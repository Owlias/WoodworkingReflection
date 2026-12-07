import pathlib,base64,sys
sys.path.insert(0,str(pathlib.Path(__file__).parent))
R=pathlib.Path(__file__).parent
s=R/'src' if (R/'src').is_dir() else R
v=R/'vendor' if (R/'vendor').is_dir() else R
css=(s/'style.css').read_text()
from build_order import ORDER as order
js='\n'.join((s/f).read_text() for f in order if (s/f).exists())
three=(v/'three-bundle.min.js').read_text()
vrm=base64.b64encode((v/'base.vrm').read_bytes()).decode()
art=(s/'art.js').read_text()
html=f"""<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,maximum-scale=1,user-scalable=no">
<title>Woodworking Reflection: The Barnaby Wars</title>
<style>{css}</style></head><body><div id="app"></div><script>{three}</script>
<script>const VRM_B64="{vrm}";</script>
<script>{art}</script><script>
{js}
</script></body></html>"""
(R/'dist').mkdir(exist_ok=True)
(R/'dist'/'index.html').write_text(html)
print(len(html))
