"""ODrop — "Nasıl Kullanılır?" bilgi penceresi."""
import tkinter as tk
from tkinter import ttk

HELP = {
    "tr": {
        "title": "ODrop — Nasıl Kullanılır?",
        "sections": [
            ("ODrop nedir?",
             "iPhone (veya herhangi bir telefon/bilgisayar) ile bu bilgisayar arasında fotoğraf, video ve dosyaları "
             "sıkıştırmadan, orijinal kalitesiyle aktarır. Gelen her şey İndirilenler\\ODrop klasörüne kaydedilir. "
             "Pencereyi kapatınca ODrop saatin yanındaki tepside çalışmaya devam eder; tamamen kapatmak için "
             "tepsi simgesine sağ tıklayıp Çıkış'ı seç."),
            ("Hangi durumda hangisini kullanmalıyım?",
             "• Telefon ve bilgisayar aynı Wi-Fi'da → Yerel Web Paneli (en hızlısı)\n"
             "• Telefon mobil veride / farklı bir ağda → Dış Ağ Tüneli veya Uzaktan Aktarım\n"
             "• Başka biri sana dosya gönderecek → Davet Linki (tepsi menüsü)\n"
             "• iPhone'da Paylaş menüsünden tek dokunuşla göndermek → iPhone Kısayolu"),
            ("1) Yerel Web Paneli — aynı Wi-Fi ağı",
             "Soldaki QR kodu iPhone kamerasıyla okut; telefonda ODrop paneli açılır. Dosyaları seç, kuyruğa eklenir ve "
             "sırayla doğrudan bu bilgisayara yüklenir. Veri internete çıkmaz, sadece evindeki/ofisindeki ağda dolaşır; "
             "bu yüzden en hızlı yöntem budur. \"Yerel Web Panelini Aç\" butonu aynı paneli bu bilgisayarda açar "
             "(adresi görmek, Kısayol indirmek ve gelen dosyaları izlemek için)."),
            ("2) Dış Ağ Tüneli — farklı ağlardayken",
             "Telefonun mobil veride ya da başka bir Wi-Fi'da ise yerel adres çalışmaz. \"Dış Ağ Tüneli Başlat\" "
             "Cloudflare üzerinden geçici bir https adresi açar ve QR kod bu adrese döner; telefon nerede olursa "
             "olsun bilgisayarına gönderebilir. Hız, telefonun internet yükleme (upload) hızıyla sınırlıdır. "
             "Büyük dosyalar otomatik olarak parçalara bölünerek gönderilir. Adresi bilen herkes yükleme yapabileceği "
             "için işin bitince tüneli kapat."),
            ("3) Uzaktan Aktarım — odrop.ozcan.work",
             "Uygulama gerektirmeyen web sürümü. İki cihazda da siteyi aç, kodu gir veya QR'ı okut; dosyalar "
             "WebRTC ile doğrudan cihazdan cihaza, uçtan uca şifreli gider. Telefondan telefona da çalışır."),
            ("4) Davet Linki — başkası sana göndersin",
             "Tepsi menüsünden \"Davet Linki Oluştur\"u seç; link panoya kopyalanır. Karşı taraf linki açıp dosyalarını "
             "seçer, sana onay penceresi gelir, kabul edince dosyalar doğrudan bu bilgisayara iner. Linkler tek "
             "kullanımlık ve sürelidir. (Ayarlarda uzak gelen kutusunun açık olması gerekir.)"),
            ("5) iPhone Kısayolu",
             "Yerel Web Panelinden \"Kısayolu İndir\" ile iPhone'una ekle. Fotoğraflar'da Paylaş → ODrop'a Gönder "
             "dediğinde seçtiklerin doğrudan bilgisayara gelir."),
            ("Hız neden değişiyor?",
             "• Aynı Wi-Fi: Wi-Fi standardı ve sinyal belirler (5 GHz ağ tercih et). 30–60 MB/s normaldir.\n"
             "• Farklı ağlar: Gönderen tarafın internet YÜKLEME hızı belirler. 100 Mbps bir ev internetinin yükleme hızı "
             "çoğu zaman 5–20 Mbps'tir; bu da saniyede ~1–2 MB demektir.\n"
             "• VPN açıksa cihazlar birbirini göremeyebilir ve aktarım yavaş bir yoldan gider; VPN'i kapat.\n"
             "• Hız göstergesi MB/s (megabayt) cinsindendir; internet hızları Mbps (megabit) ile verilir. 1 MB/s ≈ 8 Mbps."),
            ("Gizlilik",
             "Yerel panelde veri yalnızca ağında dolaşır. Uzaktan aktarım ve davet linklerinde dosyalar sunucuda "
             "saklanmaz; sunucu yalnızca iki cihazı eşleştirir."),
        ],
    },
    "en": {
        "title": "ODrop — How to Use",
        "sections": [
            ("What is ODrop?",
             "Transfers photos, videos and files between your iPhone (or any phone/computer) and this PC without "
             "compression, in original quality. Everything is saved to Downloads\\ODrop. Closing the window keeps ODrop "
             "running in the system tray; to quit, right-click the tray icon and choose Exit."),
            ("Which method should I use?",
             "• Phone and PC on the same Wi-Fi → Local Web Panel (fastest)\n"
             "• Phone on mobile data / another network → Public Tunnel or Remote Transfer\n"
             "• Someone else wants to send you files → Invite Link (tray menu)\n"
             "• One tap from the iPhone Share sheet → iPhone Shortcut"),
            ("1) Local Web Panel — same Wi-Fi",
             "Scan the QR code on the left with your iPhone camera; the ODrop panel opens on the phone. Pick files, "
             "they are queued and uploaded straight to this PC. Data never leaves your local network, so this is the "
             "fastest option. \"Open Local Web Panel\" opens the same panel on this PC."),
            ("2) Public Tunnel — different networks",
             "If the phone is on mobile data or another Wi-Fi, the local address won't work. \"Start Public Tunnel\" "
             "opens a temporary https address via Cloudflare and the QR code switches to it. Speed is limited by the "
             "phone's upload speed. Large files are split into parts automatically. Anyone with the address can upload, "
             "so stop the tunnel when you're done."),
            ("3) Remote Transfer — odrop.ozcan.work",
             "The browser version. Open the site on both devices and enter the code or scan the QR; files go directly "
             "device-to-device over WebRTC, end-to-end encrypted. Works phone-to-phone too."),
            ("4) Invite Link — let someone send to you",
             "Choose \"Create Invite Link\" from the tray menu; the link is copied. The other person opens it and picks "
             "files, you get an approval prompt, and accepted files land on this PC. Links are single-use and expire."),
            ("5) iPhone Shortcut",
             "Download the Shortcut from the Local Web Panel and add it on your iPhone. Share → Send to ODrop sends the "
             "selected items straight to this PC."),
            ("Why does the speed vary?",
             "• Same Wi-Fi: Wi-Fi standard and signal decide (prefer 5 GHz). 30–60 MB/s is normal.\n"
             "• Different networks: the sender's internet UPLOAD speed decides. A 100 Mbps home line often uploads at "
             "5–20 Mbps, i.e. ~1–2 MB/s.\n"
             "• With a VPN on, devices may not see each other and traffic takes a slower path; turn it off.\n"
             "• Speeds are shown in MB/s (megabytes); internet plans use Mbps (megabits). 1 MB/s ≈ 8 Mbps."),
            ("Privacy",
             "With the local panel, data stays on your network. With remote transfer and invite links, files are never "
             "stored on the server; it only pairs the two devices."),
        ],
    },
}


def open_help_window(root: tk.Misc, theme: dict, lang: str = "tr", scale: float = 1.0):
    data = HELP.get(lang, HELP["tr"])
    win = tk.Toplevel(root)
    win.title(data["title"])
    win.configure(bg=theme["bg_page"])
    w, h = int(640 * scale), int(620 * scale)
    try:
        x = root.winfo_rootx() + max(0, (root.winfo_width() - w) // 2)
        y = root.winfo_rooty() + max(0, (root.winfo_height() - h) // 2)
        win.geometry(f"{w}x{h}+{x}+{y}")
    except Exception:
        win.geometry(f"{w}x{h}")
    win.minsize(int(480 * scale), int(400 * scale))
    win.transient(root)

    frame = tk.Frame(win, bg=theme["bg_card"], highlightthickness=1, highlightbackground=theme["border"])
    frame.pack(fill=tk.BOTH, expand=True, padx=14, pady=14)

    text = tk.Text(
        frame,
        wrap="word",
        bd=0,
        highlightthickness=0,
        padx=18,
        pady=14,
        bg=theme["bg_card"],
        fg=theme["text_main"],
        font=("Segoe UI", 10),
        spacing1=2,
        spacing3=2,
        cursor="arrow",
    )
    sb = ttk.Scrollbar(frame, orient=tk.VERTICAL, command=text.yview)
    text.configure(yscrollcommand=sb.set)
    sb.pack(side=tk.RIGHT, fill=tk.Y)
    text.pack(side=tk.LEFT, fill=tk.BOTH, expand=True)

    text.tag_configure("h", font=("Segoe UI", 11, "bold"), foreground=theme["text_main"], spacing1=12, spacing3=4)
    text.tag_configure("p", font=("Segoe UI", 10), foreground=theme["text_muted"], lmargin1=2, lmargin2=2)

    for i, (heading, body) in enumerate(data["sections"]):
        text.insert("end", heading + "\n", "h")
        text.insert("end", body + "\n", "p")
    text.configure(state="disabled")

    close = tk.Button(
        win,
        text="Kapat" if lang == "tr" else "Close",
        command=win.destroy,
        relief="flat",
        bd=0,
        padx=16,
        pady=6,
        cursor="hand2",
        font=("Segoe UI", 9, "bold"),
        bg=theme["btn_primary_bg"],
        fg=theme["btn_primary_fg"],
        activebackground=theme["btn_primary_hover"],
        activeforeground=theme["btn_primary_fg"],
    )
    close.pack(pady=(0, 14))
    win.bind("<Escape>", lambda e: win.destroy())
    win.focus_set()
    return win
