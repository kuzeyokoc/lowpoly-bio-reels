---
name: watch-video
description: Watch a video the user shares (uploaded file, raw MP4 link, or out/ render) by turning it into timed contact sheets and looking at them. Use when the user says "watch this", "look at this video", or shares a video file/link.
---
# Watch a video

1. Find the file: uploads land in `/root/.claude/uploads/<session>/` (run `ls -t /root/.claude/uploads/*/ | head`). For a direct MP4 link, `curl -L -o "$SCRATCH/in.mp4" <url>`. YouTube/TikTok/Instagram page links usually can't be downloaded here: ask the user to upload the file or screen-record it.
2. Run `python3 .claude/skills/watch-video/sheets.py <video> <outdir>`. It prints duration, size, fps, audio loudness, and writes:
   - `first2s.png`: 8 frames from the first 2 seconds (the hook),
   - `sheet_N.png`: 12 frames per sheet, evenly through the video, each stamped with its time.
3. Read every PNG with the Read tool. Describe what happens second by second, then answer what the user asked (style, hook, pacing, what to copy as a principle). Never copy someone else's characters, art or exact video.
