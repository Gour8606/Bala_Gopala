/**
 * Bala Gopala & Sandipani Gurukul - Voice Pack Builder
 *
 * Human "how to play" recordings live in voice/hi/ and voice/en/, one file per
 * game, named after the game key (voice/hi/bubbles.mp3, voice/en/aarti.m4a ...).
 *
 *   node voice-pack.js          rebuild voice/manifest.json and voice/SCRIPT.md
 *   node voice-pack.js --check  only report; exit 1 if the manifest is out of date
 *
 * The app reads voice/manifest.json at start-up; a game without a file keeps the
 * grown-up's own recording or the device's synthesized voice.
 */
const fs = require('fs');
const path = require('path');
const { ToddlerApp, GAME_CATALOG, VOICE_PACK_FILE } = require('./app.js');

const VOICE_DIR = path.join(__dirname, 'voice');
const LANGS = ['hi', 'en'];
const EXTENSIONS = ['.mp3', '.m4a', '.ogg', '.wav'];
const MAX_BYTES = 1024 * 1024;

function readGuidance() {
  const host = {};
  ToddlerApp.prototype.initGameGuidance.call(host);
  return host.gameGuidance;
}

function scan() {
  const clips = {};
  const problems = [];
  const gameKeys = GAME_CATALOG.map((g) => g.key);
  LANGS.forEach((lang) => {
    const dir = path.join(VOICE_DIR, lang);
    if (!fs.existsSync(dir)) return;
    fs.readdirSync(dir).sort().forEach((name) => {
      if (name.charAt(0) === '.') return;
      const ext = path.extname(name).toLowerCase();
      const key = path.basename(name, path.extname(name));
      const rel = lang + '/' + name;
      if (EXTENSIONS.indexOf(ext) === -1) { problems.push(rel + ': not an audio file the app plays (' + EXTENSIONS.join(', ') + ')'); return; }
      if (gameKeys.indexOf(key) === -1) { problems.push(rel + ': "' + key + '" is not a game key'); return; }
      if (!VOICE_PACK_FILE.test(rel)) { problems.push(rel + ': use a lower-case file name and extension'); return; }
      const size = fs.statSync(path.join(dir, name)).size;
      if (size === 0) { problems.push(rel + ': empty file'); return; }
      if (size > MAX_BYTES) problems.push(rel + ': ' + Math.round(size / 1024) + ' KB is large for one spoken line (still included)');
      const clipKey = key + ':' + lang;
      if (clips[clipKey]) { problems.push(rel + ': second recording for ' + clipKey + ' ignored (' + clips[clipKey] + ' is used)'); return; }
      clips[clipKey] = rel;
    });
  });
  return { clips: clips, problems: problems };
}

function buildScript(guidance, clips) {
  const lines = ['# Voice pack script', '',
    'Read each line warmly and slowly, as you would to a small child. Save one file per line,',
    'named as shown, then run `npm run voice-pack`. A tick means the recording is present.', ''];
  GAME_CATALOG.forEach((game) => {
    lines.push('## ' + game.icon + ' ' + game.name.en + ' (`' + game.key + '`)', '');
    LANGS.forEach((lang) => {
      const done = clips[game.key + ':' + lang];
      lines.push('- [' + (done ? 'x' : ' ') + '] `voice/' + (done || lang + '/' + game.key + '.mp3') + '`  ');
      lines.push('  ' + guidance[game.key][lang]);
    });
    lines.push('');
  });
  return lines.join('\n');
}

function main() {
  const checkOnly = process.argv.indexOf('--check') !== -1;
  const guidance = readGuidance();
  const result = scan();
  const manifestPath = path.join(VOICE_DIR, 'manifest.json');
  const manifestText = JSON.stringify({ clips: result.clips }, null, 2) + '\n';
  const total = GAME_CATALOG.length;

  LANGS.forEach((lang) => {
    const missing = GAME_CATALOG.filter((g) => !result.clips[g.key + ':' + lang]).map((g) => g.key);
    console.log(lang + ': ' + (total - missing.length) + ' of ' + total + ' games recorded' + (missing.length && missing.length < total ? ' (missing: ' + missing.join(', ') + ')' : ''));
  });
  result.problems.forEach((p) => console.log('  ! ' + p));

  if (checkOnly) {
    const current = fs.existsSync(manifestPath) ? fs.readFileSync(manifestPath, 'utf8') : '';
    if (current !== manifestText) {
      console.log('voice/manifest.json is out of date - run: npm run voice-pack');
      process.exit(1);
    }
    return;
  }
  fs.mkdirSync(VOICE_DIR, { recursive: true });
  fs.writeFileSync(manifestPath, manifestText);
  fs.writeFileSync(path.join(VOICE_DIR, 'SCRIPT.md'), buildScript(guidance, result.clips));
  console.log('Wrote voice/manifest.json and voice/SCRIPT.md');
}

// Real recordings that replace a synthesized sound: sounds/<name>.mp3
const SOUND_NAMES = ['cow', 'calf', 'shankha', 'peacock', 'elephant', 'koel', 'goat', 'horse', 'swan', 'parrot', 'deer', 'monkey'];
const SOUNDS_DIR = path.join(__dirname, 'sounds');

function scanSounds() {
  const sounds = {};
  const problems = [];
  if (!fs.existsSync(SOUNDS_DIR)) return { sounds: sounds, problems: problems };
  fs.readdirSync(SOUNDS_DIR).sort().forEach((name) => {
    if (name.charAt(0) === '.' || name === 'manifest.json' || /\.md$/.test(name)) return;
    const ext = path.extname(name).toLowerCase();
    const key = path.basename(name, path.extname(name));
    if (EXTENSIONS.indexOf(ext) === -1) { problems.push('sounds/' + name + ': not an audio file the app plays'); return; }
    if (SOUND_NAMES.indexOf(key) === -1) { problems.push('sounds/' + name + ': "' + key + '" is not a sound the app can replace (' + SOUND_NAMES.join(', ') + ')'); return; }
    if (name !== name.toLowerCase()) { problems.push('sounds/' + name + ': use a lower-case file name'); return; }
    const size = fs.statSync(path.join(SOUNDS_DIR, name)).size;
    if (size === 0) { problems.push('sounds/' + name + ': empty file'); return; }
    if (size > MAX_BYTES) problems.push('sounds/' + name + ': ' + Math.round(size / 1024) + ' KB is large for a short sound (still included)');
    if (sounds[key]) { problems.push('sounds/' + name + ': second recording for ' + key + ' ignored'); return; }
    sounds[key] = name;
  });
  return { sounds: sounds, problems: problems };
}

function soundsMain(checkOnly) {
  const result = scanSounds();
  const found = Object.keys(result.sounds);
  console.log('sounds: ' + found.length + ' of ' + SOUND_NAMES.length + ' recorded' + (found.length ? ' (' + found.join(', ') + ')' : ''));
  result.problems.forEach((p) => console.log('  ! ' + p));
  const manifestPath = path.join(SOUNDS_DIR, 'manifest.json');
  const text = JSON.stringify({ sounds: result.sounds }, null, 2) + '\n';
  if (checkOnly) {
    const current = fs.existsSync(manifestPath) ? fs.readFileSync(manifestPath, 'utf8') : '';
    if (current !== text) { console.log('sounds/manifest.json is out of date - run: npm run voice-pack'); process.exit(1); }
    return;
  }
  fs.mkdirSync(SOUNDS_DIR, { recursive: true });
  fs.writeFileSync(manifestPath, text);
  console.log('Wrote sounds/manifest.json');
}

if (require.main === module) {
  main();
  soundsMain(process.argv.indexOf('--check') !== -1);
}
module.exports = { scan, buildScript, readGuidance, scanSounds, SOUND_NAMES };
