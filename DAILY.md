# Daily reel job

Make today's reel, upload it to YouTube Shorts, and report back. Work unattended: don't ask questions, make reasonable calls.
All on-screen text and captions are in English.

## 1. Tools
- Check python3 with numpy, Pillow and playwright (chromium), plus ffmpeg and gh.
- Install anything missing: `pip install --break-system-packages numpy pillow playwright`, `python3 -m playwright install chromium` (add `--with-deps` if it complains about libraries), `apt-get install -y ffmpeg`.
- If `vendor/three.module.min.js` is missing, run `npm pack three@0.160.0` and extract `build/three.module.min.js`.

## 2. Topic and format
- Run `git pull` first. The topic is `topics.json` → `queue[0]`.
- "(loop)" in the topic means a seamless loop. Otherwise pick story or loop by fit. Don't use the same format three days in a row (check `done`).

## 3. Research
- Do at least 2 web searches (textbook or review-level sources: OpenStax, NCBI Bookshelf, LibreTexts, WHO, Britannica).
- Every caption claim must be supported by a source, and the sources go in `post.sources`.

## 4. Write the episode
- Read STYLE.md fully, and read `episodes/how-a-cut-stops-bleeding.js` and `episodes/how-a-vaccine-trains-you.js` as references.
- Write `episodes/<slug>.js`, following STYLE.md exactly: framing, caption length limits (body max 3 lines of 24 characters), pure `update(t)`, accuracy rules.
- Make it visually rich: a clear main actor, 4 to 6 beats, camera moves, sfx cues on every visual hit, a counter or tags where they help, and a music mood arc.

## 5. Render and check
- Run `python3 render.py episodes/<slug>.js --preview` and look at `out/<slug>/check.png`.
- Fix any text overflow, hidden or offscreen actors, empty-looking frames, or page errors, then preview again. For loops, confirm frame 0 matches the last frame.
- Run the full render: `python3 render.py episodes/<slug>.js`.
- Grab 2 frames with ffmpeg and look at them. Check the audio with `ffmpeg -i out/<slug>/<slug>.mp4 -af volumedetect -f null -`: the mean should be around -15 to -20 dB.
- If the render fails, debug and retry, up to 3 attempts.

## 6. Upload the video to GitHub Releases
- Run `gh release create <slug> out/<slug>/<slug>.mp4 out/<slug>/thumb.png --title "<title>" --notes-file out/<slug>/post.txt`.
- The public video URL is `https://github.com/<owner>/<repo>/releases/download/<slug>/<slug>.mp4`. Get owner/repo from `gh repo view --json nameWithOwner`.
- Check it with `curl -sIL <url>`: it should end in HTTP 200.

## 7. Post to YouTube (Zapier)
- Use the Zapier tools, app `YouTubeV4CLIAPI`, action `upload_video`. Run `inspect_zapier_actions` first.
- Parameters:
  - title: a punchy Shorts title, 60 characters or fewer
  - description: the post caption, a blank line, the hashtags, a blank line, then "Sources:" and the source URLs
  - video: the release URL from step 6
  - privacy_status: `public`
  - category_id: Education (resolve the dynamic enum)
  - made_for_kids: `false`
  - default_language: `en`
  - default_audio_language: `en`
  - tags: 5 to 8 plain keywords
- If Zapier is unavailable or the upload fails, don't stop. Report the error, and the user will upload by hand.

## 8. Save state
- In `topics.json`, remove `queue[0]` and append to `done`: `{slug, title, date (today, Europe/Istanbul), format: "story" or "loop", youtube: "<video url or null>"}`.
- If fewer than 7 topics remain in the queue, append 10 fresh, specific, visual biology topics that don't duplicate anything done or queued, marking cycles with " (loop)".
- Commit `episodes/<slug>.js` and `topics.json`, plus any engine.js / render.py / sfx.py fixes. Keep those backward compatible with older episodes.
- Never commit `out/`.
- Push to the default branch. If a direct push is refused, open a PR and merge it (`gh pr create --fill && gh pr merge --squash --delete-branch`), so tomorrow's run sees the updated queue.

## 9. Report (final message, ready to paste)
- YouTube link (or the upload error).
- MP4 download link (the release URL), for posting to Instagram by hand.
- Instagram caption + hashtags.
- Sources list.

## If it fails
If you could not produce a working reel, don't change topics.json. Say briefly what failed.
