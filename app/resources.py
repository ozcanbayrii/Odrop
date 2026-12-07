"""Paketlenmiş (PyInstaller) ve geliştirme ortamında ortak kaynak yolu çözümü."""
import sys
from pathlib import Path


def bundle_dir() -> Path:
    if getattr(sys, "frozen", False) and hasattr(sys, "_MEIPASS"):
        return Path(sys._MEIPASS)
    return Path(__file__).resolve().parent.parent


def resource_path(*parts: str) -> Path:
    return bundle_dir().joinpath(*parts)


APP_ICON_ICO = resource_path("assets", "app", "odrop.ico")
APP_ICON_PNG_256 = resource_path("assets", "app", "icon_256.png")
APP_ICON_PNG_64 = resource_path("assets", "app", "tray_64.png")
APP_ICON_PNG_32 = resource_path("assets", "app", "icon_32.png")
