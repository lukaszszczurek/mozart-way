"""Składa podgląd landingu v2 w jednym pliku HTML.

Kroki (z folderu repo):
    npm i --no-save vite-plugin-singlefile
    VITE_MW_STILL=1 npx vite build -c vite.v2.config.ts
    python scripts/v2-podglad.py [folder_na_strone_do_publikacji]

Wynik: _podglad/index.html z zasobami obok (otwiera się dwuklikiem).
Z argumentem: dodatkowo ta sama strona jako fragment HTML (bez <html>/<head>/<body>) w podanym folderze.
"""
import io
import os
import re
import shutil
import subprocess
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC = os.path.join(ROOT, 'dist-v2', 'v2-standalone.html')
OUT = os.path.join(ROOT, '_podglad')

ASSETS = [
    'v2/hero/sigma-mark.svg',
    'v2/hero/sigma-text.svg',
    'v2/hero/ads/szukamy-5-maturzystow.webp',
    'v2/hero/ads/kolejna-jedynka.webp',
    'v2/hero/ads/korepetytor-byl.webp',
    'v2/hero/ads/rodzicu-nie-musisz.webp',
    'v2/sigma-study.webp',
    'v2/hero/warsztat.webp',
    'v2/uslugi/szkolenia.webp',
    'v2/uslugi/doradztwo.webp',
    'education/brand/mozart-way-wordmark-dark.svg',
    'education/brand/mozart-way-wordmark-light.svg',
    'education/brand/mozart-way-mark-violet.svg',
    'v2/system-demo-poster.jpg',
]
VIDEO = 'v2/system-demo.mp4'


def relative_paths(html):
    """Ścieżki od korzenia domeny zamienia na względne, a /book na pełny adres kalendarza."""
    for q in ('"', "'", '`'):
        html = html.replace(q + '/v2/', q + 'v2/')
        html = html.replace(q + '/education/', q + 'education/')
        html = html.replace(q + '/book' + q, q + 'https://mozartway.com/book' + q)
    return html


def copy_assets(dest):
    for rel in ASSETS:
        target = os.path.join(dest, rel)
        os.makedirs(os.path.dirname(target), exist_ok=True)
        shutil.copyfile(os.path.join(ROOT, 'public', rel), target)
    video = os.path.join(dest, VIDEO)
    os.makedirs(os.path.dirname(video), exist_ok=True)
    cached = os.path.join(ROOT, 'dist-v2', 'system-demo-720.mp4')
    if not os.path.exists(cached):
        # Film w 720p (wersja na stronę ma 1080p i 13,9 MB), żeby podgląd był lekki.
        subprocess.run(
            ['ffmpeg', '-y', '-loglevel', 'error', '-i', os.path.join(ROOT, 'public', VIDEO),
             '-vf', 'scale=-2:720', '-c:v', 'libx264', '-crf', '27', '-preset', 'medium',
             '-c:a', 'aac', '-b:a', '96k', '-movflags', '+faststart', cached],
            check=True,
        )
    shutil.copyfile(cached, video)


def fragment(html):
    """Strona bez <!doctype>, <html>, <head> i <body>: tytuł, fonty, style, potem treść i skrypt."""
    head = re.search(r'<head>(.*?)</head>', html, re.S).group(1)
    body = re.search(r'<body>(.*)</body>', html, re.S).group(1)
    keep = []
    keep += re.findall(r'<title>.*?</title>', head, re.S)
    keep += re.findall(r'<link[^>]*fonts\.googleapis[^>]*>', head)
    keep += re.findall(r'<style.*?</style>', head, re.S)
    scripts = re.findall(r'<script.*?</script>', head, re.S)
    return '\n'.join(keep) + '\n' + body.strip() + '\n' + '\n'.join(scripts) + '\n'


def main():
    html = relative_paths(io.open(SRC, encoding='utf-8').read())
    os.makedirs(OUT, exist_ok=True)
    io.open(os.path.join(OUT, 'index.html'), 'w', encoding='utf-8', newline='').write(html)
    copy_assets(OUT)
    print('podglad:', os.path.join(OUT, 'index.html'))

    if len(sys.argv) > 1:
        dest = sys.argv[1]
        os.makedirs(dest, exist_ok=True)
        io.open(os.path.join(dest, 'mozart-way-landing.html'), 'w', encoding='utf-8', newline='').write(fragment(html))
        copy_assets(dest)
        print('fragment:', os.path.join(dest, 'mozart-way-landing.html'))


if __name__ == '__main__':
    main()
