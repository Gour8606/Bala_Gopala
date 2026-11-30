# Voice pack — human "how to play" guidance

Drop one recording per game and language here and the app speaks it instead of
the device's synthesized voice.

1. Open `voice/SCRIPT.md` for the line to read for each game, in Hindi and English.
2. Record each line (a phone's voice recorder is fine) and save it as
   `voice/hi/<game>.mp3` or `voice/en/<game>.mp3`, using the game key shown in
   the script, e.g. `voice/hi/bubbles.mp3`.
3. Run `npm run voice-pack`. It rebuilds `voice/manifest.json`, ticks off what is
   recorded in `SCRIPT.md`, and reports anything misnamed or missing.

Notes
- Formats: `.mp3` plays everywhere and is the safe choice. `.m4a` and `.wav` also
  work; `.ogg` may not play in Safari. A clip that cannot be decoded falls back
  to the synthesized voice.
- Keep each clip short (the script lines take 10–15 seconds) and small — mono,
  64–96 kbps is plenty.
- The pack can be partial. Any game without a file keeps the synthesized voice.
- A recording a parent makes in the app (Parent Guide → Record Voice Guidance)
  takes priority over the pack on that device.
- Only use recordings you have the right to distribute.
