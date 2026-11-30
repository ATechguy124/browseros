{
"id": "weather-app",
"name": "Atmosphere Weather",
"version": "1.2.0",
"author": "ATechguy124",
"icon": "fa-cloud-sun",
"width": 540,
"height": 420,
"html": "<div id='weather-app-root' style='height:100%; display:flex; flex-direction:column; background:#090d16; color:#38bdf8; font-family:monospace; padding:14px; box-sizing:border-box; font-size:13px; overflow-y:auto;'>Loading index.js from ATechguy124/browseros-packages...</div>",
"script": "(async () => { const root = document.getElementById('weather-app-root'); try { const res = await fetch('https://raw.githubusercontent.com/ATechguy124/browseros-packages/main/index.js'); if (!res.ok) throw new Error('HTTP ' + res.status); const code = await res.text(); root.innerHTML = ''; const fn = new Function('container', code); fn(root); } catch (err) { root.style.color = '#f43f5e'; root.textContent = 'Failed to load index.js: ' + err.message; } })();"
} 
