# Kids games

## Tuckaway House (hide and seek)

One page, `public/index.html`, holds the whole game: art, music, voice and font. It makes no network requests, and its content security policy blocks them.

- Works with a TV remote (arrows and OK), keyboard, touch and mouse.
- Five rooms, three star levels each: shapes, numbers, letters, colors, and a mix.
- All characters, art and music are original and made in code.
- Child names and photos are entered on the Grown-ups screen and stay in that browser. **Never commit names, photos or badge files.**

To change it, edit `src/hide-and-seek/` and run `python3 src/hide-and-seek/build.py`. To change spoken lines, edit `lines.json` and run `voice.py` first (needs ffmpeg with flite).

Render: static site, no build step, publish folder `public`.

Font: Fredoka, SIL Open Font License. Voice: Flite "slt".
