"""يبني نسخة للمشاركة (واتساب وغيره): ملف HTML واحد فيه الصفحة والـ CSS والـ JS
و team.csv وملفات العقد و board.json لو موجود، فيشتغل لوحده على الموبايل أو الكمبيوتر.
النسخة دي للمشاهدة بس.

التشغيل:  python build_share.py      ← الناتج: dist/Mechatronics27.html
"""
import datetime
import json
import os
import re

ROOT = os.path.dirname(os.path.abspath(__file__))


def read(rel):
    with open(os.path.join(ROOT, rel), encoding="utf-8") as f:
        return f.read()


def main():
    files = {"data/team.csv": read("data/team.csv")}
    if os.path.isfile(os.path.join(ROOT, "data/board.json")):
        files["data/board.json"] = read("data/board.json")
    for name in sorted(os.listdir(os.path.join(ROOT, "contract"))):
        if name.endswith(".md"):
            files[f"contract/{name}"] = read(f"contract/{name}")

    html = read("index.html")
    # الـ CSS والـ JS جوه الملف نفسه
    html = re.sub(r'<link rel="stylesheet" href="(css/[^"]+)">',
                  lambda m: "<style>\n" + read(m.group(1)) + "</style>", html)
    html = re.sub(r'<script src="(js/[^"]+)"></script>',
                  lambda m: "<script>\n" + read(m.group(1)).replace("</script", "<\\/script") + "</script>", html)

    marker = '<script type="application/json" id="seed">{}</script>'
    if marker not in html:
        raise SystemExit("لم يُعثر على وسم seed داخل index.html")
    seed = json.dumps({"builtAt": datetime.date.today().isoformat(), "files": files}, ensure_ascii=False).replace("<", "\\u003c")
    html = html.replace(marker, f'<script type="application/json" id="seed">{seed}</script>')

    os.makedirs(os.path.join(ROOT, "dist"), exist_ok=True)
    out = os.path.join(ROOT, "dist", "Mechatronics27.html")
    with open(out, "w", encoding="utf-8", newline="\n") as f:
        f.write(html)
    print(f"{out}  ({len(files)} files)")


if __name__ == "__main__":
    main()
