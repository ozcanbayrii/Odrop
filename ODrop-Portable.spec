# -*- mode: python ; coding: utf-8 -*-
# ODrop TAŞINABİLİR derlemesi: tek dosya (kurulum gerektirmez, açılışı biraz daha yavaştır)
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
        'pydoc_data', 'lib2to3', 'idlelib',
        'pip', 'numpy', 'watchfiles',
        'PIL.ImageQt', 'PIL.ImageShow', 'tkinter.test',
    ],
    noarchive=False,
    optimize=1,
)
pyz = PYZ(a.pure)

exe = EXE(
    pyz,
    a.scripts,
    a.binaries,
    a.datas,
    [],
    name='ODrop-Portable',
    icon='assets/app/odrop.ico',
    debug=False,
    bootloader_ignore_signals=False,
    strip=False,
    upx=False,
    runtime_tmpdir=None,
    console=False,
    disable_windowed_traceback=False,
    argv_emulation=False,
    target_arch=None,
    codesign_identity=None,
    entitlements_file=None,
    version='version.txt',
)
