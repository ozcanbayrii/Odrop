; ============================================================================
;  ODrop — Windows kurulum paketi (Inno Setup 6)
;
;  Ne sağlar:
;   * "Uygulamalar / Programlar ve Özellikler" listesinde görünür, oradan kaldırılır
;   * Yayıncı adı, simge, sürüm bilgisi
;   * Başlat menüsü + isteğe bağlı masaüstü kısayolu + Windows ile başlatma
;   * Yönetici olarak kurulursa güvenlik duvarı izni (ilk açılıştaki uyarı çıkmaz)
;   * Güncellemede çalışan ODrop'u kapatır; ayarlar (%APPDATA%\ODrop) korunur
;
;  Derleme: build.bat (önce PyInstaller, sonra bu script)
;  Elle:    "C:\Program Files (x86)\Inno Setup 6\ISCC.exe" installer\ODrop.iss
; ============================================================================

#define AppName      "ODrop"
#define AppVersion   "1.1.0"
; >>> Yayıncı adı: kendi adını/soyadını buraya yaz <<<
#define AppPublisher "Özcan"
#define AppURL       "https://odrop.ozcan.work"
#define AppExe       "ODrop.exe"

[Setup]
AppId={{6E7C2B4F-0D3A-4C8E-9A51-0D20C0D7A11B}
AppName={#AppName}
AppVersion={#AppVersion}
AppVerName={#AppName} {#AppVersion}
AppPublisher={#AppPublisher}
AppPublisherURL={#AppURL}
AppSupportURL={#AppURL}
AppUpdatesURL={#AppURL}
VersionInfoVersion={#AppVersion}.0
VersionInfoCompany={#AppPublisher}
VersionInfoDescription={#AppName} Kurulum
VersionInfoProductName={#AppName}

; Kullanıcı başına kurulum (yönetici izni gerekmez); istenirse "tüm kullanıcılar" seçilebilir
DefaultDirName={autopf}\{#AppName}
PrivilegesRequired=lowest
PrivilegesRequiredOverridesAllowed=dialog
DisableProgramGroupPage=yes
DefaultGroupName={#AppName}

OutputDir=..\dist
OutputBaseFilename=ODrop-Setup-{#AppVersion}
SetupIconFile=..\assets\app\odrop.ico
UninstallDisplayIcon={app}\{#AppExe}
UninstallDisplayName={#AppName}
WizardStyle=modern
Compression=lzma2/ultra64
SolidCompression=yes
ArchitecturesAllowed=x64compatible
ArchitecturesInstallIn64BitMode=x64compatible
MinVersion=10.0

; Güncellerken çalışan ODrop'u kapat (main.py'deki tek-örnek kilidi)
AppMutex=Local\ODropDesktopSingleInstance
CloseApplications=yes
RestartApplications=no

[Languages]
Name: "turkish"; MessagesFile: "compiler:Languages\Turkish.isl"
Name: "english"; MessagesFile: "compiler:Default.isl"

[CustomMessages]
turkish.StartupTask=Windows açıldığında ODrop'u otomatik başlat (önerilir)
english.StartupTask=Start ODrop automatically when Windows starts (recommended)
turkish.FirewallRule=ODrop
english.FirewallRule=ODrop
turkish.LaunchApp=ODrop'u şimdi başlat
english.LaunchApp=Launch ODrop now

[Tasks]
Name: "desktopicon"; Description: "{cm:CreateDesktopIcon}"; GroupDescription: "{cm:AdditionalIcons}"
Name: "startup"; Description: "{cm:StartupTask}"; GroupDescription: "{cm:AdditionalIcons}"

[Files]
Source: "..\dist\ODrop\*"; DestDir: "{app}"; Flags: ignoreversion recursesubdirs createallsubdirs

[Icons]
Name: "{autoprograms}\{#AppName}"; Filename: "{app}\{#AppExe}"
Name: "{autodesktop}\{#AppName}"; Filename: "{app}\{#AppExe}"; Tasks: desktopicon

[Registry]
Root: HKCU; Subkey: "Software\Microsoft\Windows\CurrentVersion\Run"; ValueType: string; ValueName: "ODrop"; ValueData: """{app}\{#AppExe}"""; Flags: uninsdeletevalue; Tasks: startup

[Run]
; Yönetici kurulumunda güvenlik duvarına izin ekle (ilk açılıştaki Windows uyarısı çıkmaz)
Filename: "{sys}\netsh.exe"; Parameters: "advfirewall firewall delete rule name=""ODrop"" program=""{app}\{#AppExe}"""; Flags: runhidden; Check: IsAdminInstallMode
Filename: "{sys}\netsh.exe"; Parameters: "advfirewall firewall add rule name=""ODrop"" dir=in action=allow program=""{app}\{#AppExe}"" enable=yes profile=private,domain"; Flags: runhidden; Check: IsAdminInstallMode
Filename: "{app}\{#AppExe}"; Description: "{cm:LaunchApp}"; Flags: nowait postinstall skipifsilent

[UninstallRun]
Filename: "{sys}\taskkill.exe"; Parameters: "/F /IM {#AppExe}"; Flags: runhidden; RunOnceId: "KillODrop"
Filename: "{sys}\netsh.exe"; Parameters: "advfirewall firewall delete rule name=""ODrop"" program=""{app}\{#AppExe}"""; Flags: runhidden; RunOnceId: "DelFirewall"; Check: IsAdminInstallMode

[UninstallDelete]
Type: filesandordirs; Name: "{app}"
