<!DOCTYPE html>
<html lang="es" translate="no">
<head>
<meta charset="utf-8">
<meta name="google" content="notranslate">
<title>Para ti 💖</title>
<meta name="viewport" content="width=device-width, initial-scale=1">
<style>html,body{height:100%;margin:0;background:#0c0b12;color:#f4f1f7;font-family:system-ui,sans-serif;display:grid;place-items:center;text-align:center}a{color:#ff7fb0}</style>
</head>
<body>
<div>Abriendo tu regalo 💖<br><br><small><a id="l" href="primera-pagina/">si no abre, toca aquí</a></small></div>
<script>
function ir(p){ p = p || "primera-pagina"; document.getElementById("l").href = p + "/"; location.replace(p + "/"); }
var s = document.createElement("script");
s.src = "pagina-actual.js?t=" + Date.now();
s.onload = function(){ ir(typeof PAGINA !== "undefined" ? PAGINA : window["PÁGINA"]); };
s.onerror = function(){ ir(); };
document.body.appendChild(s);
</script>
</body>
</html>
