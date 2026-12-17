import base64
from pathlib import Path
root=Path(__file__).resolve().parents[1]
text=(root/'template.html').read_text().replace('<html lang=', '<!-- '+(root/'assets/LICENSE').read_text()+' -->\n<html lang=')
import json
payload=json.dumps(json.loads((root/'gifts.json').read_text()),ensure_ascii=False).replace('<',r'\u003c')
text=text.replace('id="data">{}','id="data">'+payload)
for name in ['assets/three.min.js','editor.js','motifs.js','music.js','keepsakes.js','miniatures.js','box.js']:
    text=text.replace('<script src="'+name+'"></script>', '<script>'+(root/name).read_text()+'</script>')
for font in ('longcang','caveat'):
    path='assets/'+font+'.ttf'
    text=text.replace(path,'data:font/ttf;base64,'+base64.b64encode((root/path).read_bytes()).decode())
    text=text.replace('</html>','<script type="text/plain">'+(root/'assets'/(font+'.txt')).read_text()+'</script></html>')
(root/'index.html').write_text(text.replace('assets/sea.svg','data:image/svg+xml;base64,'+base64.b64encode((root/'assets/sea.svg').read_bytes()).decode()))
