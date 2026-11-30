# Sound pack — real recordings in place of synthesized sounds

Every sound in the app is generated in code, so none of them is a real cow or a
real conch. To use real recordings, drop audio files here, named after the sound:

`cow` `calf` `shankha` `peacock` `elephant` `koel` `goat` `horse` `swan`
`parrot` `deer` `monkey`

For example `sounds/cow.mp3` and `sounds/shankha.mp3`. Then run
`npm run voice-pack`, which rebuilds `sounds/manifest.json`.

Notes
- `.mp3` plays everywhere; `.m4a` and `.wav` also work.
- Keep each clip short (1–4 seconds), trimmed to start on the sound, mono, and
  free of background talking or music.
- The pack can be partial. Any sound without a file stays synthesized.
- Only use recordings you made yourself or have the right to distribute
  (public domain or CC0 are simplest).
