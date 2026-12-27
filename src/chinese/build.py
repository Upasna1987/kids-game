"""Joins the source files into one page: public-chinese/index.html. Run: python3 build.py"""
import base64,os
os.chdir(os.path.dirname(os.path.abspath(__file__)))
rd=lambda n:open(n,encoding='utf8').read()
font=lambda n,f:"@font-face{font-family:"+n+";src:url(data:font/woff;base64,"+base64.b64encode(open(f,'rb').read()).decode()+") format('woff')}\n"
scr=''.join('<div id="%s" class="scr"></div>'%i for i in 'title who edit home menu play end book up'.split())
h='''<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><title>Lumi's Chinese</title>
<meta name="viewport" content="width=device-width,initial-scale=1"><meta name="referrer" content="no-referrer"><meta name="robots" content="noindex">
<meta http-equiv="Content-Security-Policy" content="default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; img-src data:; font-src data:">
<link rel="icon" href="data:,">
<style>'''+font('Fredoka','fredoka.woff')+font('LumiPinyin','pinyin.woff')+rd('style.css')+'''</style></head><body>
<div id="stage">'''+scr+'''</div><div id="turn">Turn your phone sideways</div>
<script>
var STROKES='''+rd('strokes.json')+',AUDIO='+rd('audio.json')+';\n'+rd('friends.js')+rd('words.js')+rd('pics.js')+rd('game.js')+'''</script></body></html>'''
os.makedirs('../../public-chinese',exist_ok=True);open('../../public-chinese/index.html','w',encoding='utf8').write(h);print(len(h))
