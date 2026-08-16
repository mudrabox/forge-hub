---
name: media-toolkit
description: >-
  Best-practice recipes for working with audio, video, and images on the local
  machine using ffmpeg / ffprobe (transcode, trim, concat, overlay, scale,
  thumbnails, extract audio, GIF, slideshow-from-images+audio) and mpv (preview
  playback). Also covers decoding base64/data-URL media returned by the Forge
  Cloud gateway (/v1/ai/tts, /v1/ai/images, /v1/ai/videos) and playing generated
  audio/video inside a Forge conversation (HTML5 artifact). Use this whenever a
  task involves converting, editing, inspecting, generating, or playing media
  files. Trigger phrases: "convert this video", "trim/clip", "extract audio",
  "make a gif", "thumbnail", "overlay/watermark", "resize image", "combine audio
  and images into a video", "play this audio/video", "what codec/duration is
  this file".
---

# Media toolkit (ffmpeg · ffprobe · mpv)

Installed locally (Homebrew): `ffmpeg` 9.x, `ffprobe`, `mpv`. The agent drives
them through the **bash tool**. `libmpv` is available for embedding, but for
playback **inside a Forge conversation** prefer an HTML5 artifact (see §5).

> Runnable blocks: the chat terminal may not have Homebrew on PATH, so every
> block below starts by adding it. Always quote paths with spaces.

## 0. Setup line (prepend to any block)
```bash
export PATH="/opt/homebrew/bin:$PATH"
```

## 1. Inspect a file (always do this first)
```bash
export PATH="/opt/homebrew/bin:$PATH"
ffprobe -v error -print_format json -show_format -show_streams "input.mp4"
# Quick duration only:
ffprobe -v error -show_entries format=duration -of csv=p=0 "input.mp4"
```

## 2. Convert / transcode (sane, widely-playable defaults)
```bash
export PATH="/opt/homebrew/bin:$PATH"
# H.264 + AAC MP4 (best compatibility). -crf 18–28 (lower = better/larger).
ffmpeg -i "input.mov" -c:v libx264 -preset medium -crf 23 -c:a aac -b:a 128k -movflags +faststart "output.mp4"
# WebM (VP9):  -c:v libvpx-vp9 -crf 32 -b:v 0 -c:a libopus
```

## 3. Trim / clip  (fast, no re-encode when cutting on keyframes)
```bash
export PATH="/opt/homebrew/bin:$PATH"
ffmpeg -ss 00:00:05 -to 00:00:12 -i "input.mp4" -c copy "clip.mp4"          # fast copy
ffmpeg -ss 5 -i "input.mp4" -t 7 -c:v libx264 -crf 23 -c:a aac "clip_reenc.mp4"  # frame-accurate
```

## 4. Common edits
```bash
export PATH="/opt/homebrew/bin:$PATH"
ffmpeg -i "in.mp4" -vn -c:a libmp3lame -q:a 2 "audio.mp3"                    # extract audio
ffmpeg -ss 3 -i "in.mp4" -frames:v 1 -q:v 2 "thumb.jpg"                      # thumbnail at 3s
ffmpeg -i "in.mp4" -vf "scale=1280:-2" -c:a copy "720p.mp4"                  # scale (keep aspect)
ffmpeg -i "in.mp4" -i "logo.png" -filter_complex "overlay=W-w-20:H-h-20" "watermarked.mp4"
# High-quality GIF (2-pass palette):
ffmpeg -i "in.mp4" -vf "fps=12,scale=480:-1:flags=lanczos,palettegen" -y "/tmp/pal.png"
ffmpeg -i "in.mp4" -i "/tmp/pal.png" -filter_complex "fps=12,scale=480:-1:flags=lanczos[x];[x][1:v]paletteuse" "out.gif"
```
Concat (same codec) via demuxer:
```bash
export PATH="/opt/homebrew/bin:$PATH"
printf "file '%s'\n" "/abs/a.mp4" "/abs/b.mp4" > /tmp/list.txt
ffmpeg -f concat -safe 0 -i /tmp/list.txt -c copy "joined.mp4"
```

## 5. Play / preview
```bash
export PATH="/opt/homebrew/bin:$PATH"
mpv --no-terminal "output.mp4"     # local preview window
```
**In a Forge conversation**, don't shell out to mpv — write a small HTML artifact
so the media plays inline (Forge previews `index.html` / a localhost URL):
```html
<!-- report/play.html -->
<video src="output.mp4" controls style="max-width:100%"></video>
<audio src="audio.mp3" controls></audio>
```
Mention the workspace-relative path to the HTML (or the media) in your reply.

## 6. Decode Forge Cloud gateway output (base64 → file)
The gateway returns base64: `/v1/ai/tts` → `audioBase64`, `/v1/ai/images` →
`images[]`, `/v1/ai/videos` (Veo) → base64/gcsUri. Decode then edit/play:
```bash
export PATH="/opt/homebrew/bin:$PATH"
# jq extracts the field; base64 -D decodes (macOS flag).
jq -r '.audioBase64' tts_response.json | base64 -D > speech.mp3
jq -r '.images[0]'   img_response.json | base64 -D > image.png
mpv --no-terminal speech.mp3
```

## 7. Build a video from generated images + narration (slideshow)
```bash
export PATH="/opt/homebrew/bin:$PATH"
# frames/ has 001.png,002.png…; speech.mp3 is TTS output.
ffmpeg -framerate 1/3 -pattern_type glob -i "frames/*.png" -i "speech.mp3" \
  -c:v libx264 -pix_fmt yuv420p -vf "scale=1280:-2,format=yuv420p" -shortest "story.mp4"
```

## Guardrails
- **Never** overwrite the source; write to a new file (ffmpeg's `-y` only for temp files).
- Prefer `-c copy` for trims/concat when codecs match (fast, lossless).
- Validate the output with `ffprobe` before declaring success.
- For image resizing/format-only work, Pillow (see the `data-toolkit` skill) is
  often simpler than ffmpeg.
