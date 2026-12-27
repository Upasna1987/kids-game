# Kids games

## Tuckaway House (hide and seek)

The shared page, `public/index.html`, holds the whole game: art, music, voice and font. It makes no network requests, and its content security policy blocks them.

- Works with a TV remote (arrows and OK, number keys where the TV passes them on), keyboard, touch and mouse.
- Detective game for about age 6: find clues, answer a question for each, then work out who is hiding. Seven rooms, three star levels each; the secret one opens at 5 stars. Players can take turns on one screen.
- Questions: phonics (words in `words.js`) and math, including hopping stones for skip counting and a rocket for counting back. Grown-ups > Practice list turns topics on and off.
- Players: up to four, each with a name and a picture (one of the friends, or a photo cropped to the face). Names, photos, gems and stickers are saved only in that browser. `public/family/` just opens the game.
- Stickers (`stickers.js`): 32 designs in five textures, earned by finds and right answers and placed on three pages per player. Saved in the browser.
- Now and then a rare sparkly friend hides and gives a rare sticker.
- All characters, art and music are original and made for this game.
- **Never commit names, photos or badge files.**

To change it, edit `src/hide-and-seek/` and run `python3 src/hide-and-seek/build.py`. To change spoken lines, edit `lines.json` and run `voice.py` first (see its notes).

Render: static site, no build step, publish folder `public`.

The 3D flower bedroom (`rooms3d.json`) is our own model, rendered with Blender.

Font: Fredoka, SIL Open Font License. Voice: made with Kokoro-82M (Apache 2.0).

## Lumi's Chinese

A first Mandarin game for complete beginners, on its own site: `public-chinese/index.html`, sources in `src/chinese/`. Six lanterns (47 words): meet the words, listen, say, read, and trace 20 easy characters. A grown-ups page has a home game and hints for each lantern.

- One page, no network requests. Names and progress stay in that browser.
- Chinese words are recordings of a person. Sources and licences: `src/chinese/CREDITS.md`.
- To change it, edit `src/chinese/` and run `python3 src/chinese/build.py`. For new words, run `audio.py` first (see its notes) and add the characters to `strokes.json`.
- Render: static site, no build step, publish folder `public-chinese`.
