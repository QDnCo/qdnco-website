/* Prints the HTML behind a share image in /og/. To redraw one:
     node scripts/generate/us/og-image.mjs pest > site/_og.html
     open it at 1200x630 from a local server on site/, screenshot it, save it under the name in SHARE_IMAGES, delete _og.html */
import { TRADES } from '../../../content/us/trades.mjs'
import { renderScene } from './scene.mjs'

/** trade id: [small line, headline] */
const SHARE_IMAGES = {
  electrical: ['Marketing for contractors in the USA', 'See every lead, what it cost, and whether it was any good.'], // og-us.jpg
  pest: ['Marketing for pest control companies in the USA', 'Find the customers who sign up for the year.'], // og-us-pest-control.jpg
  realestate: ['Marketing for real estate developers in the USA', 'Launching housing projects is most of what we do.'], // og-us-real-estate.jpg
}

const id = process.argv[2] ?? 'electrical'
if (!SHARE_IMAGES[id]) throw new Error(`Unknown trade "${id}". Use one of: ${Object.keys(SHARE_IMAGES).join(', ')}`)
const [small, headline] = SHARE_IMAGES[id]

process.stdout.write(`<!doctype html><html lang="en-US"><meta charset="utf-8"><title>og</title>
<link rel="stylesheet" href="/css/us.css">
<style>body{width:1200px;height:630px;overflow:hidden;position:relative}
.box{position:absolute;inset:auto 0 0;height:675px}.pin-side{display:none}
.copy{position:absolute;left:64px;top:44px;z-index:1;width:480px}.copy img{width:190px;filter:brightness(0)}
h1{font-size:54px;margin-top:8px;line-height:1.05}p{font-size:23px;line-height:1.3;font-weight:600;color:#5b32c8;margin-top:30px;text-wrap:balance}</style>
<div class="box solo">${renderScene([TRADES.find((trade) => trade.id === id)])}</div>
<div class="copy"><img src="/brands/qdco.png" alt=""><p>${small}</p><h1>${headline}</h1></div></html>`)
