#!/usr/bin/env python3
"""content.js が参照するローカル画像から、表示用の軽い WebP を作る。

  python scripts/build-optimized-images.py

出力: assets/opt/<幅>/<元のパス(assets/ 以降)>.webp
  - 720  : トップの作品カード用サムネイル
  - 1600 : 詳細ページのメイン画像・ギャラリー用
元画像はそのまま残す。catalog.js / entry.js は opt 版を読み、無ければ元画像に戻る。
新しい画像を content.js に足したら、このスクリプトを実行してコミットする。
"""
import re
import sys
from pathlib import Path

from PIL import Image, ImageOps

ROOT = Path(__file__).resolve().parent.parent
WIDTHS = (720, 1600)
QUALITY = 80


def referenced_images():
    text = (ROOT / "content.js").read_text(encoding="utf-8")
    paths = set(re.findall(r'["\'](assets/[^"\']+\.(?:png|jpe?g))["\']', text, re.I))
    return sorted(paths)


def out_path(src, width):
    rel = Path(src).relative_to("assets")
    return ROOT / "assets" / "opt" / str(width) / rel.with_suffix(".webp")


def main():
    made = skipped = 0
    for src in referenced_images():
        source = ROOT / src
        if not source.exists():
            print(f"missing: {src}", file=sys.stderr)
            continue
        with Image.open(source) as im:
            im = ImageOps.exif_transpose(im)
            im = im.convert("RGBA" if im.mode in ("RGBA", "LA", "P") else "RGB")
            for width in WIDTHS:
                dest = out_path(src, width)
                if dest.exists() and dest.stat().st_mtime >= source.stat().st_mtime:
                    skipped += 1
                    continue
                dest.parent.mkdir(parents=True, exist_ok=True)
                copy = im.copy()
                if copy.width > width:
                    copy = copy.resize((width, round(copy.height * width / copy.width)), Image.LANCZOS)
                copy.save(dest, "WEBP", quality=QUALITY, method=6)
                made += 1
    print(f"made {made}, up to date {skipped}")


if __name__ == "__main__":
    main()
