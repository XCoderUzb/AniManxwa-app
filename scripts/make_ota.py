# OTA to'plami: app.js (server manzili joylangan) va style.css + manifest.json. GitHub Pages ga joylanadi.
import hashlib, json, os, re, shutil, time
api = open('api.txt', encoding='utf-8').read().strip() if os.path.exists('api.txt') else ''
src = 'www' if os.path.exists('www/app.js') else '.'
out = 'ota'; shutil.rmtree(out, ignore_errors=True); os.makedirs(out)
files = {}
for f in ('app.js', 'style.css'):
    s = open(os.path.join(src, f), encoding='utf-8').read()
    if f == 'app.js':
        s = s.replace('__API__', api)
        if api: s = re.sub(r'H1="[0-9a-f]{64}",H2="[0-9a-f]{64}"', 'H1="",H2=""', s)
    b = s.encode('utf-8'); open(os.path.join(out, f), 'wb').write(b)
    files[f] = {'h': hashlib.sha256(b).hexdigest(), 's': len(b)}
json.dump({'v': int(time.time()), 'need': 1, 'files': files}, open(os.path.join(out, 'manifest.json'), 'w'))
open(os.path.join(out, 'index.html'), 'w').write('AniManxwa OTA')
print('OTA tayyor:', {k: v['s'] for k, v in files.items()})
