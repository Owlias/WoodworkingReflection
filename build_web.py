#!/usr/bin/env python3
"""Build the standalone website into ./web (for GitHub Pages or any static host).

  python3 build_web.py                # uses VERSION and RELEASE_TITLE files
  python3 build_web.py --build abc123 # override the build id (CI passes the git commit)

Output:
  web/index.html            small page shell (never cached long-term)
  web/version.json          {version, build, title}; open games poll it to show "Update is out"
  web/sw.js                 service worker: offline play + caching of the big files
  web/manifest.webmanifest  lets phones "Add to Home Screen" as an app
  web/icons/                app icons
  web/assets/*.<hash>.*     game code, 3D engine, 3D model, illustrations, styles.
                            Names change only when contents change, so players re-download
                            only what an update actually touched.
"""
import argparse, base64, hashlib, json, pathlib, re, shutil, subprocess, sys, time

ROOT = pathlib.Path(__file__).parent
sys.path.insert(0, str(ROOT))
from build_order import ORDER

def _dir(name):  # works with the normal layout (src/, vendor/, site/) or with every file in one flat folder
    d = ROOT / name
    return d if d.is_dir() else ROOT
SRC, VENDOR, SITE, OUT = _dir('src'), _dir('vendor'), _dir('site'), ROOT / 'web'
TITLE = 'Woodworking Reflection: The Barnaby Wars'


def h(data: bytes) -> str:
    return hashlib.sha256(data).hexdigest()[:10]


def put(name: str, ext: str, data: bytes) -> str:
    fn = f'{name}.{h(data)}.{ext}'
    (OUT / 'assets' / fn).write_bytes(data)
    return 'assets/' + fn


def lazy_files():
    """Unit portraits and illustrations become separate small files that load only when shown.
    Returns (javascript defining PORTRAITS and ART, list of their asset paths)."""
    paths = []
    # pre-rendered portraits (render_portraits.js): portraits/<id>_<crop>.webp
    crops = ['card', 'half', 'full', 'face']
    pdir = ROOT / 'portraits'
    port = {}
    if pdir.is_dir():
        (OUT / 'assets' / 'p').mkdir(parents=True, exist_ok=True)
        for f in sorted(pdir.glob('*.webp')):
            m = re.match(r'(.+)_(card|half|full|face)$', f.stem)
            if not m:
                continue
            uid, crop = m.groups()
            data = f.read_bytes()
            hh = h(data)[:8]
            fn = f'assets/p/{uid}_{crop}.{hh}.webp'
            (OUT / fn).write_bytes(data)
            paths.append(fn)
            port.setdefault(uid, ['', '', '', ''])[crops.index(crop)] = hh
    # illustrations: art.js holds them as base64; split them out
    art = {}
    src = (SRC / 'art.js').read_text()
    (OUT / 'assets' / 'a').mkdir(parents=True, exist_ok=True)
    for k, fx, fy, b in re.findall(r'([a-z0-9_]+):\{fx:([-\d.]+),fy:([-\d.]+),b:"([^"]+)"\}', src):
        data = base64.b64decode(b)
        fn = f'assets/a/{k}.{h(data)[:8]}.webp'
        (OUT / fn).write_bytes(data)
        paths.append(fn)
        art[k] = {'fx': float(fx), 'fy': float(fy), 'url': fn}
    js = f'const PORTRAITS={json.dumps(port, separators=(",", ":"))};\nconst ART={json.dumps(art, separators=(",", ":"))};\n'
    return js, paths, len(port), len(art)


def git_build() -> str:
    try:
        return subprocess.check_output(['git', 'rev-parse', '--short', 'HEAD'], cwd=ROOT, stderr=subprocess.DEVNULL).decode().strip()
    except Exception:
        return time.strftime('%Y%m%d%H%M%S')


def make_icons():
    (OUT / 'icons').mkdir(parents=True, exist_ok=True)
    src_icon = SITE / 'icon-512.png'
    try:
        from PIL import Image
        im = Image.open(src_icon).convert('RGBA')
        for s in (192, 512):
            im.resize((s, s), Image.LANCZOS).save(OUT / 'icons' / f'icon-{s}.png')
    except Exception:
        for s in (192, 512):
            shutil.copy(src_icon, OUT / 'icons' / f'icon-{s}.png')


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--build', default=None)
    a = ap.parse_args()
    version = (ROOT / 'VERSION').read_text().strip()
    title = (ROOT / 'RELEASE_TITLE').read_text().strip() if (ROOT / 'RELEASE_TITLE').exists() else ''
    build = a.build or git_build()

    if OUT.exists():
        shutil.rmtree(OUT)
    (OUT / 'assets').mkdir(parents=True)

    lazy_js, lazy, n_port, n_art = lazy_files()
    game = (lazy_js + '\n'.join((SRC / f).read_text() for f in ORDER if (SRC / f).exists())).encode()
    files = {
        'css': put('style', 'css', (SRC / 'style.css').read_bytes()),
        'three': put('three', 'js', (VENDOR / 'three-bundle.min.js').read_bytes()),
        'vrm': put('base', 'vrm', (VENDOR / 'base.vrm').read_bytes()),
        'game': put('game', 'js', game),
    }

    boot = '''<div id="boot" style="position:fixed;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;background:linear-gradient(#e8c999,#b98a55);font:900 18px sans-serif;color:#3b2a00;z-index:99999">
<img src="icons/icon-192.png" width="96" height="96" alt="" style="border-radius:22px;box-shadow:0 6px 18px #0004">
<div>Loading the Barnaby Wars…</div><div style="font:600 12px sans-serif;opacity:.7">First visit downloads about 8 MB. After that it opens instantly, even offline.</div></div>'''
    html = f'''<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,maximum-scale=1,user-scalable=no">
<title>{TITLE}</title>
<meta name="description" content="A parody anime gacha game built from a very long email thread about a woodworking reflection.">
<meta name="theme-color" content="#3b2a6a">
<link rel="manifest" href="manifest.webmanifest">
<link rel="icon" href="icons/icon-192.png"><link rel="apple-touch-icon" href="icons/icon-192.png">
<link rel="stylesheet" href="{files['css']}">
</head><body><div id="app"></div>{boot}
<script>const WEB_BUILD={json.dumps({'version': version, 'build': build})};const VRM_URL="{files['vrm']}";</script>
<script src="{files['three']}"></script>
<script src="{files['game']}"></script>
<script>(function(){{var b=document.getElementById('boot');if(b){{b.style.transition='opacity .4s';b.style.opacity=0;setTimeout(function(){{b.remove()}},450);}}}})();</script>
</body></html>
'''
    (OUT / 'index.html').write_text(html)
    (OUT / '404.html').write_text(html)  # deep links still open the game
    (OUT / 'version.json').write_text(json.dumps({'version': version, 'build': build, 'title': title}))
    (OUT / 'manifest.webmanifest').write_text(json.dumps({
        'name': TITLE, 'short_name': 'Barnaby Wars', 'start_url': './', 'scope': './',
        'display': 'standalone', 'orientation': 'portrait', 'background_color': '#b98a55', 'theme_color': '#3b2a6a',
        'icons': [{'src': 'icons/icon-192.png', 'sizes': '192x192', 'type': 'image/png'},
                  {'src': 'icons/icon-512.png', 'sizes': '512x512', 'type': 'image/png', 'purpose': 'any maskable'}]}, indent=1))
    make_icons()
    shell = ['./', 'index.html', 'manifest.webmanifest', 'icons/icon-192.png', 'icons/icon-512.png']
    assets = [files[k] for k in ('css', 'three', 'game', 'vrm')]
    sw = (SITE / 'sw.template.js').read_text()
    sw = sw.replace('__BUILD__', build).replace('__SHELL__', json.dumps(shell)).replace('__ASSETS__', json.dumps(assets)).replace('__LAZY__', json.dumps(lazy))
    (OUT / 'sw.js').write_text(sw)
    (OUT / '.nojekyll').write_text('')
    total = sum(p.stat().st_size for p in OUT.rglob('*') if p.is_file())
    print(f'web/ built: version {version}, build {build}, {total/1e6:.1f} MB')
    print(f'  {n_port} unit portraits, {n_art} illustrations as on-demand files')
    for k, v in files.items():
        print(f'  {k:6} {v}  {(OUT / v).stat().st_size/1e6:.2f} MB')


if __name__ == '__main__':
    main()
