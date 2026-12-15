"""خادم محلي صغير بلا اعتماديات (Python فقط) لتعديل الخريطة من جهازك.

- يعرض ملفات المشروع، ويسمح للخريطة بالحفظ في data/team.csv و data/board.json
  وملفات العقود الموجودة فعلًا في contract/ فقط.
- يستمع على 127.0.0.1 وحده، ويرفض أي مضيف غير محلي (حماية من DNS rebinding).

التشغيل:  python serve.py            (أو انقر start.cmd مرتين)
خيارات:   python serve.py --port 8080 --no-open
"""
import argparse
import json
import os
import re
import sys
import threading
import webbrowser
from email.utils import formatdate
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from urllib.parse import unquote, urlsplit

ROOT = os.path.dirname(os.path.abspath(__file__))
HOST = "127.0.0.1"
MAX_BODY = 2_000_000
FIXED_WRITABLE = {"data/team.csv", "data/board.json"}
CONTRACT_RE = re.compile(r"^contract/[A-Za-z0-9_-]+\.md$")
TYPES = {
    ".html": "text/html; charset=utf-8", ".css": "text/css; charset=utf-8",
    ".js": "text/javascript; charset=utf-8", ".mjs": "text/javascript; charset=utf-8",
    ".json": "application/json; charset=utf-8", ".csv": "text/csv; charset=utf-8",
    ".md": "text/markdown; charset=utf-8", ".svg": "image/svg+xml",
    ".png": "image/png", ".jpg": "image/jpeg", ".ico": "image/x-icon", ".txt": "text/plain; charset=utf-8",
}


def writable(rel):
    if rel in FIXED_WRITABLE:
        return True
    # ملفات العقود: الموجودة فعلًا فقط، فمحدش يقدر ينشئ ملفات جديدة عن طريق الخادم.
    return bool(CONTRACT_RE.match(rel)) and os.path.isfile(os.path.join(ROOT, rel))


class Handler(BaseHTTPRequestHandler):
    server_version = "MapServer/1"
    ok_hosts = set()

    def log_message(self, fmt, *args):  # سجل مختصر
        if self.command == "PUT":
            sys.stderr.write("حفظ: %s\n" % unquote(urlsplit(self.path).path))

    def _send(self, code, body=b"", ctype="text/plain; charset=utf-8", extra=None):
        self.send_response(code)
        self.send_header("Content-Type", ctype)
        self.send_header("Content-Length", str(len(body)))
        self.send_header("Cache-Control", "no-store")
        for k, v in (extra or {}).items():
            self.send_header(k, v)
        self.end_headers()
        if self.command != "HEAD" and body:
            self.wfile.write(body)

    def _resolve(self):
        if self.headers.get("Host", "") not in self.ok_hosts:
            self._send(403, b"forbidden host")
            return None, None
        rel = unquote(urlsplit(self.path).path).lstrip("/") or "index.html"
        if rel == "__api/ping":
            return rel, None
        abs_path = os.path.realpath(os.path.join(ROOT, rel))
        if abs_path != ROOT and not abs_path.startswith(ROOT + os.sep):
            self._send(403)
            return None, None
        rel = os.path.relpath(abs_path, ROOT).replace(os.sep, "/")
        return rel, abs_path

    def do_GET(self):
        rel, abs_path = self._resolve()
        if rel is None:
            return
        if rel == "__api/ping":
            return self._send(200, json.dumps({"writable": True}).encode(), "application/json")
        if os.path.isdir(abs_path):
            abs_path = os.path.join(abs_path, "index.html")
        if not os.path.isfile(abs_path):
            return self._send(404, b"ENOENT")
        st = os.stat(abs_path)
        with open(abs_path, "rb") as f:
            body = f.read()
        ext = os.path.splitext(abs_path)[1].lower()
        self._send(200, body, TYPES.get(ext, "application/octet-stream"), {
            "Last-Modified": formatdate(st.st_mtime, usegmt=True),
            "ETag": '"%x-%x"' % (st.st_mtime_ns, st.st_size),
        })

    do_HEAD = do_GET

    def do_PUT(self):
        rel, abs_path = self._resolve()
        if rel is None:
            return
        origin = self.headers.get("Origin")
        if origin and re.sub(r"^https?://", "", origin) not in self.ok_hosts:
            return self._send(403)
        if not writable(rel):
            return self._send(403, b"read-only")
        size = int(self.headers.get("Content-Length") or 0)
        if size > MAX_BODY:
            return self._send(413, b"too large")
        body = self.rfile.read(size)
        os.makedirs(os.path.dirname(abs_path), exist_ok=True)
        tmp = abs_path + ".tmp"
        try:
            with open(tmp, "wb") as f:
                f.write(body)
            os.replace(tmp, abs_path)
        except OSError as e:  # غالبًا الملف مفتوح في Excel
            try:
                os.remove(tmp)
            except OSError:
                pass
            return self._send(500, ("EBUSY " + str(e)).encode())
        self._send(204)


def main():
    for s in (sys.stdout, sys.stderr):  # الكونسول ممكن ميدعمش العربي
        try:
            s.reconfigure(errors="replace")
        except Exception:
            pass
    ap = argparse.ArgumentParser(description="خادم الخريطة المحلي")
    ap.add_argument("--port", type=int, default=int(os.environ.get("PORT", 5727)))
    ap.add_argument("--no-open", action="store_true", help="لا تفتح المتصفح تلقائيًا")
    args = ap.parse_args()
    Handler.ok_hosts = {f"localhost:{args.port}", f"127.0.0.1:{args.port}"}
    srv = ThreadingHTTPServer((HOST, args.port), Handler)
    url = f"http://localhost:{args.port}"
    print(f"Mechatronics '27 map: {url}   (Ctrl+C للإيقاف)")
    if not args.no_open:
        threading.Timer(0.6, lambda: webbrowser.open(url)).start()
    try:
        srv.serve_forever()
    except KeyboardInterrupt:
        pass


if __name__ == "__main__":
    main()
