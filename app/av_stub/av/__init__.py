"""
ODrop için hafif 'av' (PyAV) yer tutucusu.

aiortc, ses/görüntü kodekleri için PyAV'ı (FFmpeg, ~70 MB) modül
seviyesinde import ediyor. ODrop yalnızca WebRTC DataChannel (dosya
aktarımı) kullandığı için bu kodeklere hiç ihtiyaç duymuyor. Bu paket,
import'ların başarılı olmasını sağlayan boş sınıflar sunar; gerçek bir
kodek kullanılmaya çalışılırsa açık bir hata verir.

Sadece PyInstaller paketine dahil edilir (ODrop.spec, pathex).
"""
import sys
import types

__version__ = "0.0.0-odrop-stub"
ODROP_STUB = True


class _Unavailable:
    """Medya kodekleri bu derlemede yok."""

    def __init__(self, *args, **kwargs):
        raise RuntimeError("ODrop: ses/görüntü kodekleri bu derlemede devre dışı (yalnızca dosya aktarımı).")

    @classmethod
    def __class_getitem__(cls, item):
        return cls


def _make(name):
    return type(name, (_Unavailable,), {"__module__": __name__})


def _attr_module(fullname):
    mod = types.ModuleType(fullname)
    mod.__dict__["__getattr__"] = lambda attr: _make(attr) if not attr.startswith("__") else (_ for _ in ()).throw(AttributeError(attr))
    mod.__path__ = []  # paket gibi davran
    sys.modules[fullname] = mod
    return mod


def __getattr__(attr):
    if attr.startswith("__"):
        raise AttributeError(attr)
    return _make(attr)


# aiortc'nin kullandığı alt modüller
for _sub in (
    "frame", "packet", "audio", "audio.codeccontext", "audio.frame", "audio.stream",
    "audio.resampler", "video", "video.codeccontext", "video.frame", "video.stream",
    "container", "codec", "logging", "error",
):
    _m = _attr_module(f"{__name__}.{_sub}")
    parent, _, child = _sub.rpartition(".")
    setattr(sys.modules[f"{__name__}.{parent}"] if parent else sys.modules[__name__], child, _m)
