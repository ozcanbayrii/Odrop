@echo off
setlocal
chcp 65001 >nul
cd /d "%~dp0"

echo ==================================================
echo   ODrop - Windows derlemesi
echo ==================================================

rem 1) Ayrı bir derleme ortamı (sistem Python'una dokunmaz)
if not exist ".build-venv\Scripts\python.exe" (
  echo [1/5] Derleme ortami olusturuluyor...
  python -m venv .build-venv || goto :error
)
set PY=.build-venv\Scripts\python.exe

echo [2/5] Bagimliliklar yukleniyor...
%PY% -m pip install --upgrade pip >nul
%PY% -m pip install -r requirements.txt -r requirements-build.txt || goto :error

rem 3) PyAV (FFmpeg ~70 MB) ODrop'ta kullanilmiyor; yerine app\av_stub paketlenir
echo [3/5] Gereksiz medya kutuphanesi (PyAV) kaldiriliyor...
%PY% -m pip uninstall -y av >nul 2>&1

echo [4/5] Uygulama derleniyor (PyInstaller)...
if exist "dist\ODrop" rmdir /s /q "dist\ODrop"
%PY% -m PyInstaller ODrop.spec --noconfirm --clean || goto :error
echo       Tasinabilir tek dosya surum derleniyor...
%PY% -m PyInstaller ODrop-Portable.spec --noconfirm || goto :error

rem 5) Kurulum paketi (Inno Setup 6 kurulu ise)
set ISCC=
if exist "%ProgramFiles(x86)%\Inno Setup 6\ISCC.exe" set ISCC="%ProgramFiles(x86)%\Inno Setup 6\ISCC.exe"
if exist "%ProgramFiles%\Inno Setup 6\ISCC.exe" set ISCC="%ProgramFiles%\Inno Setup 6\ISCC.exe"
if exist "%LOCALAPPDATA%\Programs\Inno Setup 6\ISCC.exe" set ISCC="%LOCALAPPDATA%\Programs\Inno Setup 6\ISCC.exe"
if defined ISCC (
  echo [5/5] Kurulum paketi olusturuluyor...
  %ISCC% installer\ODrop.iss || goto :error
) else (
  echo [5/5] Inno Setup bulunamadi, kurulum paketi atlandi.
  echo       Indir: https://jrsoftware.org/isdl.php  ^(sonra build.bat'i tekrar calistir^)
)

rem Imzalama (kod imzalama sertifikan varsa): ornek
rem   signtool sign /fd SHA256 /tr http://timestamp.digicert.com /td SHA256 /a dist\ODrop\ODrop.exe
rem   signtool sign /fd SHA256 /tr http://timestamp.digicert.com /td SHA256 /a dist\ODrop-Setup-*.exe

echo.
echo Tamamlandi. Cikti: dist\
echo   - ODrop-Setup-*.exe   : dagitmak icin (kurulum paketi)
echo   - ODrop-Portable.exe  : kurulumsuz tek dosya
echo   - ODrop\               : kurulum paketinin ham icerigi, tek basina kopyalama
dir /b dist
exit /b 0

:error
echo.
echo HATA: derleme durdu. Yukaridaki mesaji kontrol et.
exit /b 1
