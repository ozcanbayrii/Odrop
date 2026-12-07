# -*- mode: python ; coding: utf-8 -*-
# ODrop masaüstü derlemesi (klasör modu: kurulum paketi için hızlı açılış)
#
#   Derleme: build.bat   (veya: python -m PyInstaller ODrop.spec --noconfirm)
#
# Boyut optimizasyonu: aiortc'nin istediği PyAV (FFmpeg, ~70 MB) ODrop'ta hiç
# kullanılmadığı için app/av_stub'daki hafif yer tutucu paketlenir.

a = Analysis(
    ['main.py'],
    pathex=['app/av_stub'],
    binaries=[],
    datas=[
        ('app/static', 'app/static'),
        ('app/templates', 'app/templates'),
        ('assets/app', 'assets/app'),
    ],
    hiddenimports=[
        'uvicorn', 'uvicorn.logging', 'uvicorn.loops', 'uvicorn.loops.auto',
        'uvicorn.protocols', 'uvicorn.protocols.http', 'uvicorn.protocols.http.auto',
        'uvicorn.protocols.websockets', 'uvicorn.protocols.websockets.auto',
        'uvicorn.lifespan', 'uvicorn.lifespan.on',
        'winotify', 'pystray', 'PIL',
        'aiortc', 'aioice', 'websockets', 'pylibsrtp', 'google_crc32c', 'av',
    ],
    hookspath=['build_hooks'],
    hooksconfig={},
    runtime_hooks=[],
    excludes=[
        'unittest', 'pydoc', 'pydoc_data', 'test', 'lib2to3', 'idlelib',
        'setuptools', 'pip', 'distutils', 'numpy', 'watchfiles',
        'PIL.ImageQt', 'PIL.ImageShow', 'tkinter.test',
    ],
    noarchive=False,
    optimize=1,
)
pyz = PYZ(a.pure)

exe = EXE(
    pyz,
    a.scripts,
    [],
    exclude_binaries=True,
    name='ODrop',
    icon='assets/app/odrop.ico',
    debug=False,
    bootloader_ignore_signals=False,
    strip=False,
    upx=False,
    console=False,
    disable_windowed_traceback=False,
    argv_emulation=False,
    target_arch=None,
    codesign_identity=None,
    entitlements_file=None,
    version='version.txt',
)

coll = COLLECT(
    exe,
    a.binaries,
    a.datas,
    strip=False,
    upx=False,
    upx_exclude=[],
    name='ODrop',
)
