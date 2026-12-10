"""Laedt den statischen Export (out/) per FTPS in den Domain-Ordner bei All-Inkl.

Vorher: npm run build. Das FTP-Passwort tippst du selbst in ein kleines Fenster;
es wird weder angezeigt noch gespeichert.

Aufruf: python scripts/upload_allinkl.py [ftp-user] [ftp-host]
"""
import ftplib
import sys
from pathlib import Path

DOMAIN = "sascha-schumbera.de"
user = sys.argv[1] if len(sys.argv) > 1 else "w0226f01"
host = sys.argv[2] if len(sys.argv) > 2 else "w0226f01.kasserver.com"
local = Path(__file__).resolve().parent.parent / "out"
remote = "/" + DOMAIN
# Nie veroeffentlichen: Der Lebenslauf liegt absichtlich nur lokal (gitignored, siehe AGENTS.md)
# und geht nur auf Anfrage per Mail raus. Liegt er auf dem Server, wird er dort geloescht.
NICHT_HOCHLADEN = {"cv-sascha-schumbera.pdf"}

if not (local / "index.html").exists():
    sys.exit("out/index.html fehlt, zuerst npm run build ausfuehren.")


def passwort() -> str:
    import tkinter as tk
    from tkinter import simpledialog
    print("Passwortfenster ist offen (ggf. in der Taskleiste) ...", flush=True)
    root = tk.Tk(); root.withdraw(); root.attributes("-topmost", True); root.lift(); root.focus_force()
    pw = simpledialog.askstring("Upload " + DOMAIN, f"FTP-Passwort fuer {user}:", show="*", parent=root)
    root.destroy()
    if not pw:
        sys.exit("Abgebrochen, kein Passwort eingegeben.")
    return pw


# Erst das Passwort, dann verbinden: Der Server schliesst nach 60 s ohne Login.
pw = passwort()
ftp = ftplib.FTP_TLS(host, timeout=120)
ftp.login(user, pw)
ftp.prot_p()
try:
    ftp.cwd(remote)
except ftplib.error_perm:
    # Nicht raten, wohin die Domain zeigt: Ordner muss im KAS angelegt sein.
    print("Ordner", remote, "fehlt. Vorhanden:", ", ".join(ftp.nlst("/")))
    ftp.quit()
    sys.exit(1)
ftp.voidcmd("TYPE I")
for name in NICHT_HOCHLADEN:
    try:
        ftp.delete(name)
        print("  auf dem Server geloescht:", name)
    except ftplib.error_perm:
        pass  # nicht vorhanden

dirs = sorted({p.parent.relative_to(local).as_posix() for p in local.rglob("*") if p.is_file()} - {"."})
for d in dirs:
    teile = d.split("/")
    for i in range(1, len(teile) + 1):
        try:
            ftp.mkd("/".join(teile[:i]))
        except ftplib.error_perm:
            pass  # schon da

dateien = [p for p in local.rglob("*") if p.is_file() and p.relative_to(local).as_posix() not in NICHT_HOCHLADEN]
for n, p in enumerate(dateien, 1):
    ziel = p.relative_to(local).as_posix()
    print(f"  [{n}/{len(dateien)}] {ziel}", flush=True)
    with open(p, "rb") as fh:
        ftp.storbinary(f"STOR {ziel}", fh)
ftp.quit()
print(f"{len(dateien)} Dateien hochgeladen nach {host}:{remote}")
