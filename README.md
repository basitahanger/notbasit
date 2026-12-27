# Maleeha — Level 20 Unlocked ♡

A birthday game: cake, a button that runs away 20 times, a reveal, an envelope and a letter.

## Open it
1. Extract the ZIP (Windows: right-click > Extract All. Mac: double-click).
2. Double-click `index.html`. No installing needed.
3. Optional local server, if you have Python: run `python -m http.server` in this folder, then visit http://localhost:8000

## Make it yours
**Letter (already personalized):** open `js/config.js` in Notepad or TextEdit (plain text mode) and edit `letter`. Keep the quotes, and a comma between paragraphs.

**Song (not included):** copy an MP3 you have permission to use to `assets/audio/birthday-song.mp3`. Volume is `audio.volume` in the config (0.4 = 40%).

**Photo (placeholder until you add it):** copy it to `assets/images/maleeha-photo.jpg`. JPG is expected; a square crop looks best. For PNG or WEBP, also change `photo.src` in the config. An iPhone HEIC file must be converted to JPG first. The caption is `photo.caption`.

File names are case-sensitive online. Watch for hidden double endings like `.jpg.jpg`.

## Preview without clicking 20 times
Add one of these to the end of the page address: `?preview=reveal`, `?preview=envelope`, `?preview=letter`.
Or in the config set `developer.enabled: true` and `startingState: "letter"`. Set it back to `false` before sharing.

## Put it online
**Netlify (easiest):** sign in at netlify.com, then drag the extracted `maleeha-birthday` folder onto https://app.netlify.com/drop. Copy the link and send it to her.

**GitHub Pages:** create a repository, upload the *contents* of this folder (so `index.html` is at the top), then Settings > Pages > Deploy from a branch > main > /(root). Wait a minute for the link.

**Vercel:** import that repository and deploy with no build settings.

## Privacy
Don't upload or share the link until you're ready. A published link can be opened by anyone who has it, including your letter and photo. A free GitHub Pages repository is usually public, so the files are visible there too. The page asks search engines not to list it, but that is not a password.

## Music doesn't start?
Phones and browsers block sound until the visitor taps something. The page attempts to play on her first tap if autoplay is blocked. The ♪ button can start or mute playback. An iPhone on silent may also affect sound.

## Something missing?
- No music: check the file name and folder. The game works without it.
- Placeholder photo still showing: check the name, then refresh.
- Until you add those two files, the photo placeholder remains visible and music stays silent. A missing-file message in the browser console is expected.
- Changes not showing: hard refresh, or reopen the link in a private tab.

Fonts: Pixelify Sans and Patrick Hand (open licences in `assets/fonts`). The cake's editable source is `tools/make_cake.py`.
