import os
import sys
import time
import argparse
import threading

# PyInstaller windowed mode fix: sys.stdout and sys.stderr are None
class DummyStream:
    def write(self, s): pass
    def flush(self): pass
    def isatty(self): return False

if sys.stdout is None or not hasattr(sys.stdout, "isatty"):
    sys.stdout = DummyStream()
if sys.stderr is None or not hasattr(sys.stderr, "isatty"):
    sys.stderr = DummyStream()

import tkinter as tk
from typing import Optional


def enable_windows_dpi_awareness():
    """Yüksek DPI ekranlarda (125%/150% ölçek) bulanık yazıyı önler.
    Pencere oluşturulmadan ÖNCE çağrılmalı."""
    if sys.platform != "win32":
        return
    import ctypes
    try:
        # Per-Monitor v2 (Windows 10 1703+)
        ctypes.windll.user32.SetProcessDpiAwarenessContext(ctypes.c_void_p(-4))
        return
    except Exception:
        pass
    try:
        ctypes.windll.shcore.SetProcessDpiAwareness(2)
        return
    except Exception:
        pass
    try:
        ctypes.windll.user32.SetProcessDPIAware()
    except Exception:
        pass


def set_windows_app_id():
    """Görev çubuğunda Python simgesi yerine ODrop simgesinin görünmesi için."""
    if sys.platform == "win32":
        try:
            import ctypes
            ctypes.windll.shell32.SetCurrentProcessExplicitAppUserModelID("ODrop.Desktop")
        except Exception:
            pass


_instance_mutex = None


def already_running() -> bool:
    """Aynı anda ikinci bir ODrop açılmasını engeller (port çakışması olmasın)."""
    global _instance_mutex
    if sys.platform != "win32":
        return False
    try:
        import ctypes
        kernel32 = ctypes.WinDLL("kernel32", use_last_error=True)
        _instance_mutex = kernel32.CreateMutexW(None, False, "Local\\ODropDesktopSingleInstance")
        return ctypes.get_last_error() == 183  # ERROR_ALREADY_EXISTS
    except Exception:
        return False
import uvicorn

from app.config import config
from app.server.main import app as fastapi_app
from app.core.network import get_primary_ip
from app.core.notifier import Notifier
from gui.app_window import MainWindow
from gui.tray import SystemTrayApp
from app.core.remote_inbox import remote_inbox

class ODropApplication:
    def __init__(self, headless: bool = False, no_tray: bool = False):
        self.headless = headless
        self.no_tray = no_tray
        self.server_thread: Optional[threading.Thread] = None
        self.uvicorn_server: Optional[uvicorn.Server] = None
        self.tray_app: Optional[SystemTrayApp] = None
        self.root: Optional[tk.Tk] = None
        self.main_window: Optional[MainWindow] = None
        self.is_exiting = False

    def start_server(self):
        """Starts the FastAPI/Uvicorn server on a daemon thread."""
        u_config = uvicorn.Config(
            fastapi_app,
            host=config.host,
            port=config.port,
            log_config=None,
            log_level="info",
            access_log=False
        )
        self.uvicorn_server = uvicorn.Server(u_config)
        self.server_thread = threading.Thread(target=self.uvicorn_server.run, daemon=True)
        self.server_thread.start()
        print(f"==================================================")
        print(f"  ODrop - iPhone Dosya Aktarımı Başlatıldı!")
        print(f"  Yerel Ağ Adresi : http://{get_primary_ip()}:{config.port}")
        print(f"  Kayıt Klasörü   : {config.save_dir}")
        print(f"==================================================")

    def start_tray(self):
        """Starts the Windows System Tray icon."""
        if self.no_tray:
            return

        def _run_tray():
            self.tray_app = SystemTrayApp(
                on_show_window=self.show_window_from_tray,
                on_exit=self.exit_app
            )
            self.tray_app.start()

        tray_thread = threading.Thread(target=_run_tray, daemon=True)
        tray_thread.start()

    def show_window_from_tray(self):
        if self.root:
            def _restore():
                self.root.deiconify()
                self.root.lift()
                self.root.focus_force()
            self.root.after(0, _restore)

    def on_window_close(self):
        """When user clicks X, minimize to system tray instead of killing the server."""
        if not self.no_tray:
            self.root.withdraw()
            Notifier.show_toast(
                title="ODrop Arka Planda Aktif",
                message="iPhone'dan dosya aktarımlarını almaya devam ediyor. Açmak için tepsiyi kullanın."
            )
        else:
            self.exit_app()

    def exit_app(self):
        """Cleanly shuts down all components."""
        if self.is_exiting:
            return
        self.is_exiting = True
        print("[ODrop] Kapatılıyor...")

        if self.tray_app:
            self.tray_app.stop()

        remote_inbox.stop()

        if self.uvicorn_server:
            self.uvicorn_server.should_exit = True

        if self.root:
            try:
                self.root.destroy()
            except Exception:
                pass

        sys.exit(0)

    def run(self):
        self.start_server()
        if config.remote_inbox_enabled:
            remote_inbox.start()

        if not self.headless:
            self.start_tray()
            self.root = tk.Tk()
            try:
                from app.resources import APP_ICON_ICO
                if APP_ICON_ICO.exists():
                    self.root.iconbitmap(default=str(APP_ICON_ICO))
            except Exception:
                pass
            self.main_window = MainWindow(self.root, on_close_callback=self.on_window_close)
            try:
                self.root.mainloop()
            except KeyboardInterrupt:
                self.exit_app()
        else:
            print("[ODrop] Başsız (headless) modda çalışıyor. Durdurmak için Ctrl+C'ye basın.")
            try:
                while True:
                    time.sleep(1)
            except KeyboardInterrupt:
                self.exit_app()

def main():
    parser = argparse.ArgumentParser(description="ODrop - iPhone to Windows lossless file transfer")
    parser.add_argument("--port", type=int, default=config.port, help=f"Server port (default: {config.port})")
    parser.add_argument("--save-dir", type=str, default=None, help="Directory to save received files")
    parser.add_argument("--headless", action="store_true", help="Run without Desktop GUI window")
    parser.add_argument("--no-tray", action="store_true", help="Disable Windows System Tray icon")
    args = parser.parse_args()

    if args.port:
        config._settings["port"] = args.port
    if args.save_dir:
        config.save_dir = args.save_dir

    if already_running():
        try:
            import ctypes
            ctypes.windll.user32.MessageBoxW(None, "ODrop zaten çalışıyor.\n\nSaatin yanındaki tepsi simgesinden açabilirsin.", "ODrop", 0x40)
        except Exception:
            pass
        return

    enable_windows_dpi_awareness()
    set_windows_app_id()

    app = ODropApplication(headless=args.headless, no_tray=args.no_tray)
    app.run()

if __name__ == "__main__":
    main()
