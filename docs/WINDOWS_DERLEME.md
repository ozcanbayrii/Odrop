# ODrop — Windows derlemesi ve kurulum paketi

## Tek komutla derleme

```bat
build.bat
```

Script şunları yapar:

1. `.build-venv` adında ayrı bir Python ortamı kurar. Sistem Python'una dokunmaz.
2. `requirements.txt` ve PyInstaller'ı yükler.
3. **PyAV'ı kaldırır.** aiortc ses ve görüntü kodekleri için FFmpeg'i (~70 MB) getiriyor ama ODrop sadece dosya aktarımı (DataChannel) kullanıyor. Yerine `app/av_stub` paketlenir. Exe'deki boyut artışının asıl kaynağı buydu.
4. `dist\ODrop\` klasörünü üretir. Klasör modu, tek exe'ye göre çok daha hızlı açılır, çünkü her açılışta geçici klasöre açma işlemi yapılmaz.
5. Bilgisayarda [Inno Setup 6](https://jrsoftware.org/isdl.php) kuruluysa `dist\ODrop-Setup-1.1.0.exe` kurulum paketini de üretir.

## Kurulum paketi ne sağlıyor?

- **Uygulamalar / Programlar ve Özellikler** listesinde görünür ve oradan kaldırılabilir.
- Başlat menüsü kısayolu, isteğe bağlı masaüstü kısayolu ve "Windows ile başlat" seçeneği gelir.
- Yönetici olarak (tüm kullanıcılar için) kurulursa güvenlik duvarı izni eklenir. Böylece ilk açılıştaki Windows Güvenlik Duvarı uyarısı çıkmaz.
- Güncelleme sırasında çalışan ODrop otomatik kapatılır. Ayarlar `%APPDATA%\ODrop` içinde tutulur ve korunur. Eski taşınabilir sürümdeki ayar dosyası ilk açılışta oraya taşınır.

Yayıncı adını `installer\ODrop.iss` içindeki `AppPublisher` satırından ve `version.txt` içindeki `CompanyName` alanından değiştirebilirsin.

## "Bilinmeyen yayıncı" uyarısı

Kurulum paketi uygulamanın listede yayıncı adıyla görünmesini sağlar. Ama indirirken ve çalıştırırken Windows'un (UAC / SmartScreen) gösterdiği **"Bilinmeyen yayıncı"** yazısı yalnızca **güvenilir bir kuruluştan alınmış kod imzalama sertifikasıyla** kalkar. `sign.ps1` kendinden imzalı bir sertifika üretir. Bu sertifika sadece senin bilgisayarında geçerlidir, başkalarının bilgisayarında uyarıyı kaldırmaz.

Bireysel geliştirici için seçenekler:

| Seçenek | Not |
|---|---|
| **SignPath Foundation** | Açık kaynak projelere ücretsiz. Proje GitHub'da MIT lisanslı olduğu için başvurulabilir. İmzalama GitHub Actions ile yapılır. |
| **Certum Open Source Code Signing** | Açık kaynak geliştiricilere yönelik uygun fiyatlı bireysel sertifika. Sertifikada "Open Source Developer, Ad Soyad" yazar. |
| **SSL.com IV Code Signing** | Bireysel kimlik doğrulamalı, ücretli. |
| Azure Artifact Signing | Ayda yaklaşık 10 $, ama bireysel hesaplar şu an yalnızca birkaç ülkede açık (Türkiye listede yok). |

Sertifikayı aldıktan sonra `build.bat` sonundaki `signtool` satırlarını aç. Hem `dist\ODrop\ODrop.exe` hem de kurulum paketi imzalanır. Not: Yeni bir sertifikayla SmartScreen'in "Windows bilgisayarınızı korudu" uyarısı, indirme sayısı arttıkça kendiliğinden azalır. Ama "Bilinmeyen yayıncı" yerine adın hemen görünür.
