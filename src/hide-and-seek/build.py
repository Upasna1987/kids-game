"""Joins the source files into two pages: public/index.html (shared) and public/family/index.html (names and locked photos). Run: python3 build.py"""
import base64,os
os.chdir(os.path.dirname(os.path.abspath(__file__)))
f=base64.b64encode(open('fredoka.woff','rb').read()).decode()
rd=lambda n:open(n).read()
def page(family):
    # The shared page carries no photo pack. The family page has the pack and no voice.
    v='var FAMILY=true,VOICE={i:{},b:[],w:{}},LOCKED='+rd('locked-pack.json') if family else 'var FAMILY=false,LOCKED=null,VOICE='+rd('voice.json')
    return '''<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><title>Tuckaway House</title>
<meta name="claude:search" content="A hide and seek game for young children. They find eleven original craft kitties and little creatures in colorful rooms, using clues, phonics, mental math and memory. Works with a TV remote, touch or mouse, with gentle music and spoken clues.">
<meta name="viewport" content="width=device-width,initial-scale=1"><meta name="referrer" content="no-referrer"><meta name="robots" content="noindex">
<meta http-equiv="Content-Security-Policy" content="default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; img-src data: blob:; font-src data:">
<link rel="icon" href="data:,">
<style>@font-face{font-family:Fredoka;src:url(data:font/woff;base64,'''+f+''') format("woff")}
'''+rd('style.css')+'''</style></head><body>
<div id="stage"><div id="title" class="scr on"></div><div id="home" class="scr"></div><div id="shelf" class="scr"></div><div id="album" class="scr"></div><div id="play" class="scr"></div><div id="setup" class="scr"></div><div id="over"><div id="card"></div></div></div>
<script>
'''+rd('art.js')+'\n'+rd('words.js')+v+';\n'+rd('game.js')+rd('teach.js')+rd('stickers.js')+'''</script></body></html>'''
os.makedirs('../../public/family',exist_ok=True)
for n,x in(('index.html',False),('family/index.html',True)):
    h=page(x);open('../../public/'+n,'w').write(h);print(n,len(h))
