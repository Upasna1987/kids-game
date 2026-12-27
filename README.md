# Kids games

## Tuckaway House (hide and seek)

The shared page, `public/index.html`, holds the whole game: art, music, voice and font. It makes no network requests, and its content security policy blocks them.

- Works with a TV remote (arrows and OK, number keys where the TV passes them on), keyboard, touch and mouse.
- Detective game for about age 6: find clues, answer a question for each, then work out who is hiding. Seven rooms, three star levels each; the secret one opens at 5 stars. Two players take turns.
- Questions: phonics (words in `words.js`) and math, including hopping stones for skip counting and a rocket for counting back. Grown-ups > Practice list turns topics on and off.
- `public/family/` is a separate page where a family can add names and photos. They are saved only on that device.
- Stickers (`stickers.js`): 32 designs in five textures, earned by finds and right answers and placed on three pages per child. Saved in the browser.
- If the locked pack holds family photos, they turn up now and then as surprises. Without the pack nothing shows.
- All characters, art and music are original and made in code.
- Child names and photos are entered on the Grown-ups screen and stay in that browser. **Never commit names, photos or badge files.** `locked-pack.json` is an encrypted pack (AES-256-GCM, PBKDF2-SHA256 with 600,000 rounds). Its code is not in this repository; never add it.

To change it, edit `src/hide-and-seek/` and run `python3 src/hide-and-seek/build.py`. To change spoken lines, edit `lines.json` and run `voice.py` first (see its notes).

Render: static site, no build step, publish folder `public`.

Font: Fredoka, SIL Open Font License. Voice: made with Kokoro-82M (Apache 2.0).
