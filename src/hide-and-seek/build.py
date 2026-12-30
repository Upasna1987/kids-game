"""Joins the source files into one page: public/index.html. Run: python3 build.py"""
import base64,os
os.chdir(os.path.dirname(os.path.abspath(__file__)))
f=base64.b64encode(open('fredoka.woff','rb').read()).decode()
rd=lambda n:open(n).read()
def page():
    return '''<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><title>Tuckaway House</title>
<meta name="claude:search" content="A hide and seek game for young children. They find fourteen original craft kitties and little creatures in colorful rooms, using clues, phonics, mental math and memory. Works with a TV remote, touch or mouse, with gentle music and spoken clues.">
<meta name="viewport" content="width=device-width,initial-scale=1"><meta name="referrer" content="no-referrer"><meta name="robots" content="noindex">
<meta http-equiv="Content-Security-Policy" content="default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; img-src data: blob:; font-src data:">
<link rel="icon" href="data:,">
<style>@font-face{font-family:Fredoka;src:url(data:font/woff;base64,'''+f+''') format("woff")}
'''+rd('style.css')+'''</style></head><body>
<div id="stage"><div id="title" class="scr on"></div><div id="home" class="scr"></div><div id="shelf" class="scr"></div><div id="album" class="scr"></div><div id="play" class="scr"></div><div id="over"><div id="card"></div></div></div>
<script>
var F3D='''+rd('friends3d.json')+''';
'''+rd('art.js')+'\n'+rd('words.js')+'var PIC='+rd('rooms3d.json')+',STICK3D='+rd('stick3d.json')+',DRAWN='+rd('drawings.json')+',VOICE='+rd('voice.json')+';\n'+rd('game.js')+rd('teach.js')+rd('potion.js')+rd('why.js')+rd('learn.js')+rd('hops.js')+rd('shapes.js')+rd('tens.js')+rd('playroom.js')+rd('drawings.js')+rd('stickers.js')+'''</script></body></html>'''
h=page();open('../../public/index.html','w').write(h);print(len(h))
