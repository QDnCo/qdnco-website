/* Prints the HTML behind /og/og-us.jpg. To redraw the image:
     node scripts/generate/us/og-image.mjs > site/_og-us.html
     open it at 1200x630 from a local server on site/, screenshot it, save as site/og/og-us.jpg, delete _og-us.html */
import { TRADES } from '../../../content/us/trades.mjs'
import { renderScene } from './scene.mjs'

const electrical = TRADES.find(({ id }) => id === 'electrical')

process.stdout.write(`<!doctype html><html lang="en-US"><meta charset="utf-8"><title>og</title>
<link rel="stylesheet" href="/css/us.css">
<style>body{width:1200px;height:630px;overflow:hidden;position:relative}
.box{position:absolute;inset:auto 0 0;height:675px}.pin-side{display:none}
.copy{position:absolute;left:64px;top:44px;z-index:1;width:520px}.copy img{width:190px;filter:brightness(0)}
h1{font-size:54px;margin-top:8px;line-height:1.05}p{font-size:23px;line-height:1.3;font-weight:600;color:#5b32c8;margin-top:30px}</style>
<div class="box solo">${renderScene([electrical])}</div>
<div class="copy"><img src="/brands/qdco.png" alt=""><p>Marketing for US contractors</p><h1>See every lead, what it cost, and whether it was any good.</h1></div></html>`)
