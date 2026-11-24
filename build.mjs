import {build} from 'esbuild';import fs from 'fs';
const r=await build({entryPoints:['src/app.jsx'],bundle:true,minify:!process.argv.includes('--dev'),format:'iife',write:false,target:'es2019',jsx:'transform',alias:{react:'./shims/react.js','react-dom/client':'./shims/rdc.js','framer-motion':'./shims/fm.js'},loader:{'.js':'jsx'}});
const js=r.outputFiles[0].text.replace(/<\/script/gi,'<\\/script');
const html=`<!doctype html>
<html lang="id">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>Ikbar Firdaus | Data Analyst & Cyber Security</title>
<meta name="description" content="Portofolio Ikbar Firdaus — Data Analyst & Cyber Security, lulusan S-1 Sistem Informasi Universitas Brawijaya.">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=Bebas+Neue&family=JetBrains+Mono:wght@400;600&display=swap">
<script src="https://cdn.tailwindcss.com/3.4.17"></script>
<script>tailwind.config={theme:{extend:{colors:{bg:'rgb(var(--bg) / <alpha-value>)',fg:'rgb(var(--fg) / <alpha-value>)',ac:'rgb(var(--ac) / <alpha-value>)',ac2:'rgb(var(--ac2) / <alpha-value>)'},fontFamily:{sans:['Inter','system-ui','sans-serif'],mono:['JetBrains Mono','ui-monospace','monospace'],display:['Bebas Neue','Impact','sans-serif']}}}}</script>
<style>
:root{--bg:3 6 18;--fg:235 240 255;--ac:59 130 246;--ac2:56 189 248;color-scheme:dark;box-sizing:border-box;padding-top:env(safe-area-inset-top,0px);padding-bottom:env(safe-area-inset-bottom,0px)}
html{scroll-behavior:smooth;scroll-padding-top:calc(env(safe-area-inset-top,0px) + 20px)}
body{margin:0;background:#02040d;color:rgb(var(--fg));font-family:Inter,system-ui,sans-serif;overflow-x:hidden}
body::before{content:"";position:fixed;inset:0 0 auto;height:env(safe-area-inset-top,0px);background:#02040d;z-index:49}
.grad{background:linear-gradient(90deg,#2f6df6,#38bdf8 60%,#8aa4f8);-webkit-background-clip:text;background-clip:text;color:transparent}
.name{background:linear-gradient(90deg,#fff 25%,#7c8493);-webkit-background-clip:text;background-clip:text;color:transparent}
.strap{height:110px}
.fade-top{-webkit-mask-image:linear-gradient(transparent,#000 45%);mask-image:linear-gradient(transparent,#000 45%)}
@media(min-width:1024px){.strap{height:clamp(150px,calc(100vh - 520px),330px)}.fade-top{-webkit-mask-image:none;mask-image:none}}
@media(prefers-reduced-motion:reduce){html{scroll-behavior:auto}}
</style>
</head>
<body>
<div id="root"></div>
<script src="https://cdnjs.cloudflare.com/ajax/libs/react/18.3.1/umd/react.production.min.js"></script>
<script src="https://cdnjs.cloudflare.com/ajax/libs/react-dom/18.3.1/umd/react-dom.production.min.js"></script>
<script src="https://cdn.jsdelivr.net/npm/framer-motion@10.16.4/dist/framer-motion.js"></script>
<script>${js}</script>
</body>
</html>`;
fs.mkdirSync('dist',{recursive:true});
fs.writeFileSync('dist/index.html',html);
console.log('dist/index.html ('+(html.length/1024).toFixed(0)+' KB)');
