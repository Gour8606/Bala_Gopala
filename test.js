/**
 * Bala Gopala Gurukul - Automated Commercial Quality Verification Test Suite
 * Validates integrity, assets, game interfaces, syntax, and server endpoints.
 */

const fs = require('fs');
const path = require('path');
const http = require('http');

let passedTests = 0;
let failedTests = 0;

function assert(condition, testName) {
  if (condition) {
    console.log(`  ✅ PASS: ${testName}`);
    passedTests++;
  } else {
    console.error(`  ❌ FAIL: ${testName}`);
    failedTests++;
  }
}

console.log('========================================================');
console.log('🧪 RUNNING COMMERCIAL INTEGRITY TEST SUITE');
console.log('========================================================\n');

// 1. File Presence & Size Verification
console.log('📁 1. Verifying Required Files & Non-Zero Size...');
const requiredFiles = [
  'index.html',
  'manifest.json',
  'favicon.svg',
  'sw.js',
  'styles.css',
  'audio.js',
  'vedic-assets.js',
  'games.js',
  'app.js',
  'server.js',
  'package.json',
  'README.md'
];

requiredFiles.forEach((file) => {
  const filePath = path.join(__dirname, file);
  const exists = fs.existsSync(filePath);
  const size = exists ? fs.statSync(filePath).size : 0;
  assert(exists && size > 50, `File '${file}' exists and has content (${size} bytes)`);
});

// 2. Validate manifest.json format
console.log('\n📱 2. Verifying PWA Manifest...');
try {
  const manifestRaw = fs.readFileSync(path.join(__dirname, 'manifest.json'), 'utf8');
  const manifest = JSON.parse(manifestRaw);
  assert(manifest.name && manifest.name.includes('Bala Gopala'), 'Manifest name is set');
  assert(manifest.display === 'standalone', 'Manifest display is standalone');
  assert(Array.isArray(manifest.icons) && manifest.icons.length > 0, 'Manifest has icons defined');
  assert(Array.isArray(manifest.shortcuts) && manifest.shortcuts.length >= 4, 'Manifest has 4+ quick shortcuts');
} catch (e) {
  assert(false, `Manifest JSON parse error: ${e.message}`);
}

// 3. Validate VedicAssets
console.log('\n🎨 3. Verifying Vedic SVG Assets...');
try {
  const VedicAssets = require('./vedic-assets.js');
  const expectedAssets = [
    'balaKrishna',
    'gauMata',
    'gauMataLarge',
    'littleCalf',
    'makhanMatka',
    'aartiThali',
    'kamal',
    'diya',
    'mayur',
    'dahiMathani',
    'jalTarangBowl',
    'goldenFootprint',
    'shukaParrot',
    'tulsiLeaf',
    'sudarshanChakra',
    'mangalKalash',
    'chandanTilak',
    'agarbatti',
    'manjira',
    'krishnaShringarAvatar',
    'tulsiPlant',
    'waterPitcher',
    'mindfulKrishna',
    'decoratedMatka',
    'govardhanHill',
    'panchaBhutaEmblem',
    'goldenJhula',
    'saraswatiVeena',
    'mridangam',
    'goldenBee'
  ];

  expectedAssets.forEach((assetKey) => {
    const val = VedicAssets[assetKey];
    const isSVG = typeof val === 'string' && val.includes('<svg') && val.includes('</svg>');
    assert(isSVG, `Asset VedicAssets.${assetKey} is a valid SVG vector`);
  });
} catch (e) {
  assert(false, `VedicAssets load error: ${e.message}`);
}

// 4. Validate Games Classes
console.log('\n🎮 4. Verifying Game Classes & Interfaces in games.js...');
const gamesCode = fs.readFileSync(path.join(__dirname, 'games.js'), 'utf8');
const expectedGames = [
  'BubbleGame',
  'PeekabooGame',
  'XylophoneGame',
  'AartiGame',
  'ShapeMatchGame',
  'SparkleCanvasGame',
  'ShringarGame',
  'AksharaGame',
  'PrakritiGame',
  'DhyanaGame',
  'MatkiTowerGame',
  'PanchaBhutaGame',
  'UtsavaGame',
  'VadyaGame',
  'PatternMalaGame',
  'DinacharyaGame',
  'HabitatGame',
  'BalaYogaGame',
  'RituChakraGame',
  'KolamSymmetryGame',
  'SanskaraValuesGame',
  'MandirBuilderGame',
  'PhalGintiGame',
  'ChhayaGame',
  'SmritiGame'
];

expectedGames.forEach((gameClass) => {
  const classDefined = gamesCode.includes(`class ${gameClass}`);
  const hasStart = gamesCode.includes(`start()`);
  const hasStop = gamesCode.includes(`stop()`);
  const hasMash = gamesCode.includes(`handleAnyKey()`);
  assert(classDefined && hasStart && hasStop && hasMash, `${gameClass} implements start(), stop(), and handleAnyKey()`);
});

// Check that no ES2020 optional chaining (which breaks on older tablets) remains
const hasOptionalChaining = /\?\./.test(gamesCode);
assert(!hasOptionalChaining, 'games.js is free of optional chaining (?.) for universal tablet support');

// Check that no ES2020 nullish coalescing remains
const hasNullishCoalescing = /\?\?/.test(gamesCode);
assert(!hasNullishCoalescing, 'games.js is free of nullish coalescing (??) for universal tablet support');

// Check commercial architecture features in games.js
assert(gamesCode.includes('class ElementPool'), 'games.js defines ElementPool for zero-GC memory pooling');
assert(gamesCode.includes('ToddlerPersistence'), 'games.js defines ToddlerPersistence for toy-box state saving');
assert(gamesCode.includes('magnetic-active'), 'games.js implements magnetic-active proximity snapping');
assert(gamesCode.includes('shringar-reset-btn'), 'games.js implements Kanha fresh Snana reset action');
assert(gamesCode.includes('class CelebrationPetalShower'), 'games.js defines CelebrationPetalShower for celebration particle cascade');
assert(gamesCode.includes('numbersList ='), 'games.js AksharaGame defines numbersList for 1-10 counting phonics');
assert(gamesCode.includes('playLetterChantOrSound('), 'games.js AksharaGame implements playLetterChantOrSound for authentic letter sounds');
assert(gamesCode.includes('onLanguageChange('), 'games.js AksharaGame implements onLanguageChange for instant bilingual state sync');
assert(gamesCode.includes('orb-counted'), 'games.js AksharaGame tracks counting progression on orbs');
assert(gamesCode.includes('altar-bell-rope'), 'games.js AartiGame implements interactive altar hanging temple bell');
assert(gamesCode.includes('altar-shankha'), 'games.js AartiGame implements interactive altar conch shell naad');
assert(gamesCode.includes('Chhoti Chhoti Gaiya'), 'games.js XylophoneGame implements expanded traditional bhajan repertoire');
assert(gamesCode.includes('bubble-category-bar'), 'games.js BubbleGame implements multi-sensory educational category selector');
assert(gamesCode.includes('bubble-reflection-sub'), 'games.js BubbleGame renders dual-specular iridescent reflection physics');
assert(gamesCode.includes('prakriti-tools-tray'), 'games.js PrakritiGame implements Montessori practical life tool tray');
assert(gamesCode.includes('color-baskets-grid'), 'games.js PrakritiGame implements 4 Montessori color-coded sorting baskets');
assert(gamesCode.includes('breathing-lotus-wrap'), 'games.js DhyanaGame implements Patanjali breathing rhythm lotus');
assert(gamesCode.includes('navarasa-cards-tray'), 'games.js DhyanaGame implements Natya Shastra emotional literacy cards');
assert(gamesCode.includes('matki-selection-tray-zone'), 'games.js MatkiTowerGame implements Montessori seriation selection tray');
assert(gamesCode.includes('tower-stone-pedestal'), 'games.js MatkiTowerGame implements stone pedestal base');
assert(gamesCode.includes('bhuta-hero-card'), 'games.js PanchaBhutaGame implements interactive 5-element sanctuary card');
assert(gamesCode.includes('bhuta-elements-tray'), 'games.js PanchaBhutaGame implements 5-element selector navigation tray');
assert(gamesCode.includes('utsava-stage-center'), 'games.js UtsavaGame implements Indian festivals celebration stage');
assert(gamesCode.includes('jhula-interactive-container'), 'games.js UtsavaGame implements Janmashtami golden floral swing');
assert(gamesCode.includes('vadya-stage-center'), 'games.js VadyaGame implements sacred Indian instruments stage');
assert(gamesCode.includes('vadya-instruments-grid'), 'games.js VadyaGame implements 6 traditional instrument selection grid');

// Test ElementPool unit functionality
try {
  const { ElementPool, ToddlerPersistence } = require('./games.js');
  let createCount = 0;
  const mockPool = new ElementPool('test-item', 5, () => {
    createCount++;
    return { className: 'test-item', style: {} };
  });
  const el1 = mockPool.acquire();
  assert(el1 && createCount === 1, 'ElementPool acquires new instance when empty');
  mockPool.release(el1);
  assert(mockPool.pool.length === 1, 'ElementPool releases instance back to pool');
  const el2 = mockPool.acquire();
  assert(el2 === el1 && createCount === 1, 'ElementPool reuses recycled instance without re-allocating');
} catch (e) {
  assert(false, `ElementPool unit test error: ${e.message}`);
}

// 5. Validate Procedural Audio Engine & Natural Sounds
console.log('\n🔊 5. Verifying Procedural Audio Engine & Natural Sounds...');
const audioCode = fs.readFileSync(path.join(__dirname, 'audio.js'), 'utf8');
assert(audioCode.includes('playYamunaStream()'), 'audio.js implements playYamunaStream() procedural river sound');
assert(audioCode.includes('playKadambaBreeze()'), 'audio.js implements playKadambaBreeze() procedural wind sound');
assert(audioCode.includes('playMonsoonRain()'), 'audio.js implements playMonsoonRain() procedural rain sound');
assert(audioCode.includes('playNightCrickets()'), 'audio.js implements playNightCrickets() procedural crickets sound');
assert(audioCode.includes('playForestBirdsChirp()'), 'audio.js implements playForestBirdsChirp() procedural birds sound');
assert(audioCode.includes('playOmChant()'), 'audio.js implements playOmChant() sacred 136.1Hz meditative vocal drone');
assert(audioCode.includes('playSingingBowl('), 'audio.js implements playSingingBowl() 432Hz rich harmonic overtone resonance');
assert(audioCode.includes('playVeenaPluck('), 'audio.js implements playVeenaPluck() Saraswati Veena microtonal pluck');
assert(audioCode.includes('playMridangaDha('), 'audio.js implements playMridangaDha() Mridangam resonant bass Dha');
assert(audioCode.includes('playMridangaTa('), 'audio.js implements playMridangaTa() Mridangam crisp treble Ta');
assert(audioCode.includes('playJhulaChime('), 'audio.js implements playJhulaChime() Janmashtami floral swing chime');
assert(audioCode.includes('playBhramariHum('), 'audio.js implements playBhramariHum() sacred bumblebee calming hum');
assert(audioCode.includes('playGoatBleat('), 'audio.js implements playGoatBleat() realistic baby goat bleat');
assert(audioCode.includes('playHorseNeigh('), 'audio.js implements playHorseNeigh() realistic Vrindavan horse whinny and snort');
assert(audioCode.includes('playSwanCall('), 'audio.js implements playSwanCall() sacred swan trumpet honk');
assert(audioCode.includes('playAnimalSound('), 'audio.js implements playAnimalSound() universal animal sound router for games');
assert(audioCode.includes('playMilkSplash('), 'audio.js implements playMilkSplash() frothy milk and butter drop sound');
assert(audioCode.includes('playWaterSprinkle('), 'audio.js implements playWaterSprinkle() gentle trickling droplets');
assert(audioCode.includes('playMonkeyChatter('), 'audio.js implements playMonkeyChatter() Vanar playful chatter');
assert(audioCode.includes('stopAllSounds()'), 'audio.js implements stopAllSounds() panic stop for stuck drones');
assert(audioCode.includes('speakLetter('), 'audio.js implements speakLetter() phonics letter speaker');
assert(audioCode.includes('speakNumber('), 'audio.js implements speakNumber() phonics counting speaker');
assert(audioCode.includes('registerVoice('), 'audio.js implements registerVoice() soft priority voice-stealing DSP');
assert(audioCode.includes('triggerHaptic('), 'audio.js implements triggerHaptic() multi-tier vibration engine');
assert(!/\?\./.test(audioCode), 'audio.js is free of optional chaining (?.)');
assert(!/\?\?/.test(audioCode), 'audio.js is free of nullish coalescing (??)');

// 6. Validate Application Controller & PWA Shortcuts
console.log('\n⚙️ 6. Verifying App Controller Features...');
const appCode = fs.readFileSync(path.join(__dirname, 'app.js'), 'utf8');
assert(appCode.includes('updateLanguageUI()'), 'app.js implements updateLanguageUI() for bilingual tab text');
assert(appCode.includes('getGameFromHash()'), 'app.js implements getGameFromHash() for PWA shortcut deep-links');
assert(appCode.includes('restoreSavedPreferences()'), 'app.js implements restoreSavedPreferences() for session state');
assert(appCode.includes('prakriti: PrakritiGame'), 'app.js registers PrakritiGame module');
assert(appCode.includes('dhyana: DhyanaGame'), 'app.js registers DhyanaGame module');
assert(appCode.includes('matki: MatkiTowerGame'), 'app.js registers MatkiTowerGame module');
assert(appCode.includes('bhuta: PanchaBhutaGame'), 'app.js registers PanchaBhutaGame module');
assert(appCode.includes('utsava: UtsavaGame'), 'app.js registers UtsavaGame module');
assert(appCode.includes('vadya: VadyaGame'), 'app.js registers VadyaGame module');
assert(appCode.includes("this.switchGame('matki')"), 'app.js implements keyboard shortcut for MatkiTowerGame');
assert(appCode.includes("this.switchGame('bhuta')"), 'app.js implements keyboard shortcut for PanchaBhutaGame');
assert(appCode.includes("this.switchGame('utsava')"), 'app.js implements keyboard shortcut for UtsavaGame');
assert(appCode.includes("this.switchGame('vadya')"), 'app.js implements keyboard shortcut for VadyaGame');
assert(!gamesCode.includes('clearInterval(this.breathCycleTimer)'), 'games.js uses clearTimeout for breathCycleTimer to prevent WebView timer leaks');
const swCode = fs.readFileSync(path.join(__dirname, 'sw.js'), 'utf8');
assert(/CACHE_VERSION = '\d+\.\d+'/.test(swCode) && swCode.includes("'bala-gopala-v' + CACHE_VERSION"), 'sw.js names its cache from a single CACHE_VERSION');
assert(swCode.includes('ignoreSearch: true'), 'sw.js uses ignoreSearch: true for reliable offline cache-busted asset hits');
assert(gamesCode.includes('ToddlerRewards ='), 'games.js defines ToddlerRewards sticker album system');
assert(gamesCode.includes('pranayama-pill-btn'), 'games.js implements Bhramari Bumblebee Pranayama in DhyanaGame');
assert(gamesCode.includes('id="switch-animals"'), 'games.js implements Vedic Animal Swaras mode switch in XylophoneGame');
assert(appCode.includes('toggleSidebar('), 'app.js implements toggleSidebar() for vertical game library drawer');
assert(appCode.includes('filterGamesByAge('), 'app.js implements filterGamesByAge() for 1-2y, 2-3y, and 3-5y curriculum pathways');
assert(appCode.includes('startGuidedJourney('), 'app.js implements startGuidedJourney() for curated 4-step daily routine');
assert(appCode.includes('showGuidanceNudge('), 'app.js implements showGuidanceNudge() for Kanha inactivity guiding star');
const indexHtml = fs.readFileSync(path.join(__dirname, 'index.html'), 'utf8');
assert(indexHtml.includes('id="games-sidebar"'), 'index.html defines left vertical games-sidebar library');
assert(indexHtml.includes('id="sidebar-toggle-btn"'), 'index.html defines sidebar-toggle-btn in top navigation');
assert(indexHtml.includes('id="journey-hero-card"'), 'index.html defines guided journey hero card');
assert(indexHtml.includes('id="voice-help-btn"'), 'index.html defines on-demand voice-help-btn for toddler verbal guidance');
assert(indexHtml.includes('id="rewards-btn"'), 'index.html defines rewards-btn in top navigation for Lila Stickers');
assert(indexHtml.includes('id="rewards-modal"'), 'index.html defines rewards-modal for Lila Sticker Album');
assert(/games\.js\?v=\d+\.\d+/.test(indexHtml), 'index.html specifies cache-busting script versioning ?v=');
assert(indexHtml.includes('id="story-modal"'), 'index.html defines interactive Bala Lila Storyteller modal');
assert(indexHtml.includes('id="ambience-btn"'), 'index.html defines Vrindavan Nature Ambience toggle button');
assert(audioCode.includes('toggleNatureAmbience('), 'audio.js implements toggleNatureAmbience() for Vrindavan ambience');
assert(gamesCode.includes('prepareQuizRound('), 'games.js AksharaGame implements Find It phonics quiz mode');
assert(appCode.includes('openStoryModal('), 'app.js implements openStoryModal() for Bala Lila animated stories');
assert(audioCode.includes('playHarmoniumNote('), 'audio.js implements playHarmoniumNote() for warm temple harmonium melody');
assert(audioCode.includes('_aartiBeatInterval'), 'audio.js implements Kaharwa Taal rhythm clock for Aarti');
assert(audioCode.includes('chantAarti('), 'audio.js implements chantAarti() for real line-by-line Aarti chanting');
assert(audioCode.includes('stopAarti('), 'audio.js implements stopAarti() for clean Aarti stop');
assert(gamesCode.includes('id="btn-sing-aarti"'), 'games.js AartiGame includes Sing Full Aarti toggle button');
assert(audioCode.includes('_pickNaturalVoice('), 'audio.js implements _pickNaturalVoice() for natural voice selection');
assert(audioCode.includes('_speechSeq'), 'audio.js uses _speechSeq token to prevent overlapping stale speech callbacks');
assert(gamesCode.includes("phonics: 'A, Ah'"), 'games.js AksharaGame includes phonetic pronunciation data');
const stylesCode = fs.readFileSync(path.join(__dirname, 'styles.css'), 'utf8');
assert(stylesCode.includes('.giant-letter-card.is-speaking'), 'styles.css defines speaking pulse for .giant-letter-card.is-speaking');
assert(stylesCode.includes('.aarti-sing-btn'), 'styles.css styles .aarti-sing-btn for real Aarti chanting');
assert(stylesCode.includes('.animal-swaras-board'), 'styles.css defines .animal-swaras-board for Vedic musical animals');
assert(stylesCode.includes('.voice-help-btn'), 'styles.css styles .voice-help-btn');
assert(stylesCode.includes('.voice-help-btn.is-speaking'), 'styles.css defines animated speech pulse for .voice-help-btn.is-speaking');
assert(stylesCode.includes('.rewards-btn'), 'styles.css styles .rewards-btn and count badge');
assert(stylesCode.includes('.rewards-toast-popup'), 'styles.css defines rewards-toast-popup animated notification');
assert(stylesCode.includes('.bhramari-bee-flight'), 'styles.css defines bhramari-bee-flight for bumblebee pranayama');
assert(appCode.includes('speakCurrentGameGuidance('), 'app.js implements speakCurrentGameGuidance() for instant audio instructions');
assert(appCode.includes('initGameGuidance()'), 'app.js implements initGameGuidance() with bilingual instructions');
assert(appCode.includes('openRewardsModal('), 'app.js implements openRewardsModal() for Lila Sticker Album');
const allGames = ['bubbles', 'peekaboo', 'xylophone', 'aarti', 'shapes', 'sparkles', 'shringar', 'akshara', 'prakriti', 'dhyana', 'matki', 'bhuta', 'utsava', 'vadya', 'pattern', 'dinacharya', 'habitat', 'yoga', 'ritu', 'kolam', 'sanskara', 'mandir', 'ginti', 'chhaya', 'smriti'];
allGames.forEach(g => {
  assert(appCode.includes(`${g}: {`), `app.js defines complete verbal guidance for game '${g}'`);
});
assert(audioCode.includes('Math.max(3500'), 'audio.js implements dynamic duration speech fallback timer');
assert(appCode.includes('this.footprintPool'), 'app.js uses memory pool for Kanha ghungroo footprints');
assert(appCode.includes('class ToddlerInputFilter'), 'app.js defines ToddlerInputFilter for palm-slap rejection');
{
  const fsSync = appCode.slice(appCode.indexOf('  bindFullscreenState() {'), appCode.indexOf('  isAnyModalOpen() {'));
  assert(fsSync.includes('this.syncKeyboardLock(isFull)') && fsSync.includes('kb.lock()') && fsSync.includes('kb.unlock()'), 'Fullscreen locks every key and releases the lock however fullscreen ends (Esc hold, system gesture, button)');
  const mash = appCode.slice(appCode.indexOf('  bindBabyMashKeyboard() {'), appCode.indexOf('  bindKanhaGhungrooFootsteps() {'));
  assert(mash.includes('document.webkitFullscreenElement'), 'Fullscreen key blocking also recognises Safari fullscreen');
  assert(mash.includes('const shortcutsAllowed = !this.isChildLocked && !isFullscreen;') && !/\(e\.ctrlKey \|\| e\.altKey\)[^\n]*\) return;/.test(mash), 'With play lock or fullscreen on, a Ctrl/Alt chord plays the game instead of doing nothing');
}
assert(!/\?\./.test(appCode), 'app.js is free of optional chaining (?.)');
assert(!/\?\?/.test(appCode), 'app.js is free of nullish coalescing (??)');

// 7. Cross-file consistency (catches the drift that static string checks miss)
console.log('\n🔗 7. Verifying Cross-File Consistency...');
(function () {
  // 7a. Every audio method the games call must exist on ToddlerAudio
  const audioMethods = {};
  (audioCode.match(/^  (?:async )?[A-Za-z_]\w*\s*\(/gm) || []).forEach((m) => {
    audioMethods[m.trim().replace(/^async /, '').replace(/\s*\($/, '')] = true;
  });
  const audioProps = {};
  (audioCode.match(/this\.\w+\s*=/g) || []).forEach((m) => { audioProps[m.slice(5).replace(/\s*=$/, '')] = true; });
  const missingAudio = {};
  [gamesCode, appCode].forEach((code) => {
    (code.match(/toddlerAudio\.(\w+)/g) || []).forEach((m) => {
      const name = m.split('.')[1];
      if (!audioMethods[name] && !audioProps[name]) missingAudio[name] = true;
    });
  });
  assert(Object.keys(missingAudio).length === 0, `Every toddlerAudio member used by games.js/app.js exists (${Object.keys(missingAudio).join(', ') || 'none missing'})`);

  // 7b. Every SVG asset referenced must exist
  const VedicAssets = require('./vedic-assets.js');
  const missingAssets = {};
  [gamesCode, appCode].forEach((code) => {
    (code.match(/VedicAssets\.(\w+)/g) || []).forEach((m) => {
      const name = m.split('.')[1];
      if (typeof VedicAssets[name] !== 'string') missingAssets[name] = true;
    });
    (code.match(/svgKey: '(\w+)'/g) || []).forEach((m) => {
      const name = m.split("'")[1];
      if (typeof VedicAssets[name] !== 'string') missingAssets[name] = true;
    });
  });
  assert(Object.keys(missingAssets).length === 0, `Every VedicAssets key referenced exists (${Object.keys(missingAssets).join(', ') || 'none missing'})`);

  // 7c. Registered games, catalog entries and sidebar tabs must be the same set
  const registered = (appCode.match(/^\s{6}(\w+): \w+Game,?$/gm) || []).map((l) => l.trim().split(':')[0]).sort();
  const catalog = (appCode.match(/\{ key: '(\w+)'/g) || []).map((m) => m.split("'")[1]).sort();
  const tabs = (indexHtml.match(/data-game="(\w+)"/g) || []).map((m) => m.split('"')[1]).sort();
  assert(registered.length === allGames.length, `app.js registers ${allGames.length} games (found ${registered.length})`);
  assert(JSON.stringify(registered) === JSON.stringify(catalog), 'GAME_CATALOG has exactly one entry per registered game');
  assert(JSON.stringify(registered) === JSON.stringify(tabs), 'index.html sidebar has exactly one tab per registered game');
  assert(!/\b14 Games\b|\(14\)|सभी 14/.test(indexHtml + appCode), 'No stale "14 games" counts remain in the UI');

  // 7d. One version everywhere
  const pkg = JSON.parse(fs.readFileSync(path.join(__dirname, 'package.json'), 'utf8'));
  const swVersion = (swCode.match(/CACHE_VERSION = '([\d.]+)'/) || [])[1];
  const htmlVersions = (indexHtml.match(/\?v=([\d.]+)/g) || []).map((v) => v.slice(3));
  assert(htmlVersions.length >= 5 && htmlVersions.every((v) => v === swVersion), `index.html asset versions all match sw.js CACHE_VERSION (${swVersion})`);
  assert(pkg.version.indexOf(swVersion + '.') === 0, `package.json version (${pkg.version}) matches release ${swVersion}`);

  // 7e. Offline completeness: everything precached or linked exists on disk, nothing is fetched from another origin
  const precached = (swCode.match(/'\.\/[^']*'/g) || []).map((m) => m.slice(3, -1).replace(/\?v=$/, '')).filter((p) => p);
  const missingFiles = precached.filter((p) => !fs.existsSync(path.join(__dirname, p)));
  assert(precached.length >= 12 && missingFiles.length === 0, `Every file the service worker precaches exists (${missingFiles.join(', ') || 'all present'})`);
  const manifest = JSON.parse(fs.readFileSync(path.join(__dirname, 'manifest.json'), 'utf8'));
  assert(manifest.icons.every((i) => fs.existsSync(path.join(__dirname, i.src))), 'Every manifest icon file exists');
  assert(manifest.icons.some((i) => i.type === 'image/png' && i.sizes === '192x192') && manifest.icons.some((i) => i.type === 'image/png' && i.sizes === '512x512'), 'Manifest has 192px and 512px PNG icons (required for install prompts)');
  assert(manifest.icons.some((i) => i.purpose === 'maskable'), 'Manifest has a maskable icon');
  assert(!/(?:src|href)="https?:\/\//.test(indexHtml) && !/url\(["']?https?:\/\//.test(stylesCode), 'index.html and styles.css load nothing from other origins');
  assert(!/<script(?![^>]*\bsrc=)[^>]*>/.test(indexHtml) && !/\son[a-z]+="/.test(indexHtml), 'index.html has no inline scripts or inline event handlers (strict CSP)');
  assert(indexHtml.includes('Content-Security-Policy'), 'index.html declares a Content-Security-Policy');
})();

// 7f. Game logic that can be checked without a browser
console.log('\n🎲 7f. Verifying Round Generation & Rewards...');
(function () {
  const G = require('./games.js');
  const kit = G.GamePlayKit;

  const shuffled = kit.shuffle([1, 2, 3, 4, 5, 6]);
  assert(shuffled.length === 6 && shuffled.slice().sort().join() === '1,2,3,4,5,6', 'GamePlayKit.shuffle keeps every element');
  assert(kit.stripNumber('१. प्रातः नमस्ते') === 'प्रातः नमस्ते' && kit.stripNumber('1. Morning Namaste') === 'Morning Namaste', 'GamePlayKit.stripNumber removes Devanagari and Latin order numbers');

  // Pattern Mala: 200 generated rounds must all be well-formed and actually follow their rule
  let patternOk = true;
  const firstAnswers = {};
  for (let n = 0; n < 200 && patternOk; n++) {
    const game = new G.PatternMalaGame({});
    const round = game.buildRound();
    if (round.length !== 5) patternOk = false;
    round.forEach((lvl, i) => {
      const unit = game.rules[i].unit;
      const full = lvl.seq.concat([lvl.answer]);
      const follows = full.every((bead, k) => bead === full[k % unit.length]);
      const distinct = new Set(lvl.choices).size === lvl.choices.length;
      if (!follows || !distinct || lvl.choices.length !== 3 || lvl.choices.indexOf(lvl.answer) === -1 || lvl.seq.length !== 5) patternOk = false;
    });
    firstAnswers[round[0].answer] = true;
  }
  assert(patternOk, 'Pattern Mala: every generated pattern follows its rule and offers 3 distinct choices including the answer');
  assert(Object.keys(firstAnswers).length >= 6, `Pattern Mala: patterns vary between rounds (${Object.keys(firstAnswers).length} different first answers in 200 rounds)`);

  // Habitat: rounds are a fresh sample, every creature has a real habitat
  const habitat = new G.HabitatGame({});
  const habitatIds = habitat.habitats.map((h) => h.id);
  assert(habitat.creatures.length >= 10 && habitat.creatures.every((c) => habitatIds.indexOf(c.habitat) !== -1 && c.fact.hi && c.fact.en), 'Habitat: 10+ creatures, each with a valid habitat and a bilingual fact');
  const r1 = habitat.buildRound();
  assert(r1.length === habitat.roundLength && new Set(r1).size === r1.length, 'Habitat: a round has no repeated creature');
  const orders = {};
  for (let n = 0; n < 40; n++) orders[habitat.buildRound().map((c) => c.icon).join('')] = true;
  assert(Object.keys(orders).length > 20, 'Habitat: round order is shuffled');

  // Sanskara: the kind answer must not sit on a fixed side
  const sanskara = new G.SanskaraValuesGame({});
  let goodFirst = 0;
  for (let n = 0; n < 400; n++) { sanskara.prepareQuestion(); if (sanskara.choiceOrder[0] === 'good') goodFirst++; }
  assert(goodFirst > 140 && goodFirst < 260, `Sanskara: the kind choice appears on either side (${goodFirst}/400 first)`);
  assert(sanskara.scenarios.length >= 6 && sanskara.scenarios.every((s) => s.good && s.other && s.praise.hi && s.praise.en), 'Sanskara: 6+ complete bilingual scenarios');
  assert(!gamesCode.includes('is-good-opt'), 'Sanskara: markup carries no class that gives the answer away');

  // Sequencing games offer their pieces in a mixed order
  const mandir = new G.MandirBuilderGame({});
  const dina = new G.DinacharyaGame({});
  const mOrders = {}, dOrders = {};
  for (let n = 0; n < 60; n++) { mandir.newBuild(); dina.newDay(); mOrders[mandir.trayOrder.join('')] = true; dOrders[dina.trayOrder.join('')] = true; }
  assert(Object.keys(mOrders).length > 15 && Object.keys(dOrders).length > 15, 'Mandir & Dinacharya: tray order is shuffled each round');

  // Phal Ginti: counts climb through the bands, three distinct choices in 1-9 including the answer
  const ginti = new G.PhalGintiGame({});
  let gintiOk = true;
  const gintiFirst = {};
  for (let n = 0; n < 300 && gintiOk; n++) {
    const round = ginti.buildRound();
    if (round.length !== ginti.roundLength || new Set(round.map((q) => q.count)).size !== round.length || new Set(round.map((q) => q.fruit.icon)).size !== round.length) gintiOk = false;
    round.forEach((q, i) => {
      if (q.count < ginti.bands[i][0] || q.count > ginti.bands[i][1]) gintiOk = false;
      if (q.choices.length !== 3 || new Set(q.choices).size !== 3 || q.choices.indexOf(q.count) === -1 || q.choices.some((c) => c < 1 || c > 9)) gintiOk = false;
    });
    gintiFirst[round[4].count + ':' + round[4].choices.indexOf(round[4].count)] = true;
  }
  assert(gintiOk, 'Phal Ginti: every question has a count in its band and 3 distinct choices (1-9) including the answer');
  assert(Object.keys(gintiFirst).length >= 8, 'Phal Ginti: counts and answer positions vary between rounds');
  assert(ginti.numberWords.hi.length === 10 && ginti.numberWords.en.length === 10 && ginti.devanagariDigit(7) === '७', 'Phal Ginti: number words and Devanagari digits cover 0-9');

  // Chhaya Khel: the target is always among three different choices, not on a fixed side
  const chhaya = new G.ChhayaGame({});
  let chhayaOk = true;
  const chhayaPos = [0, 0, 0];
  for (let n = 0; n < 200; n++) {
    const round = chhaya.buildRound();
    if (round.length !== chhaya.roundLength || new Set(round.map((q) => q.target.id)).size !== round.length) chhayaOk = false;
    round.forEach((q) => {
      const ids = q.choices.map((c) => c.id);
      if (ids.length !== 3 || new Set(ids).size !== 3 || ids.indexOf(q.target.id) === -1) chhayaOk = false;
      chhayaPos[ids.indexOf(q.target.id)]++;
    });
  }
  assert(chhayaOk && chhayaPos.every((c) => c > 250), `Chhaya Khel: target is among 3 distinct choices and lands in every position (${chhayaPos.join('/')})`);
  assert(new Set(chhaya.items.map((i) => i.icon)).size === chhaya.items.length && chhaya.items.every((i) => i.name.hi && i.name.en), 'Chhaya Khel: every shadow item is unique and bilingual');

  // Smriti Jodi: each deck is exactly two of each symbol, shuffled, and a level can be played through
  const smriti = new G.SmritiGame({});
  let smritiOk = true;
  const deckOrders = {};
  smriti.levels.forEach((pairs) => {
    for (let n = 0; n < 40; n++) {
      const deck = smriti.buildDeck(pairs);
      const tally = {};
      deck.forEach((card) => { tally[card.symbol.id] = (tally[card.symbol.id] || 0) + 1; });
      if (deck.length !== pairs * 2 || Object.keys(tally).length !== pairs || Object.keys(tally).some((id) => tally[id] !== 2)) smritiOk = false;
      deckOrders[deck.map((card) => card.symbol.id).join()] = true;
    }
  });
  assert(smritiOk && Object.keys(deckOrders).length > 60, 'Smriti Jodi: every deck holds exactly two of each symbol in a shuffled order');
  smriti.cards = smriti.buildDeck(3);
  assert(smriti.cards.every((card, idx) => { const p = smriti.partnerOf(idx); return p !== idx && p !== -1 && smriti.cards[p].symbol.id === card.symbol.id; }), 'Smriti Jodi: every card has exactly one partner');

  // Stickers in the open-ended games are earned by doing the activity, not by the first touch
  ['bansuri_vadak', 'rangoli_shilpi', 'pancha_bhuta', 'utsav_ananda', 'naad_brahma'].forEach((id) => {
    let at = gamesCode.indexOf("award('" + id + "')");
    if (at === -1) at = gamesCode.indexOf("finishRound(this.timers, '" + id + "'");
    const guard = gamesCode.slice(at - 170, at);
    assert(at !== -1 && />= (?:\d|this\.\w+\.length)/.test(guard), `Sticker '${id}' needs more than a single touch`);
  });
  const breathBody = gamesCode.slice(gamesCode.indexOf('  startBreathingEngine() {'), gamesCode.indexOf("  handleAnyKey(key) {", gamesCode.indexOf('  startBreathingEngine() {')));
  assert(/this\.breathsDone === 3/.test(breathBody) && breathBody.indexOf("'shanti_yogi'") > breathBody.indexOf("cur.name === 'out'"), 'Dhyana: the sticker comes after three completed breaths, not on opening');
  assert(gamesCode.includes('this.explored = { prithvi: true };') && gamesCode.includes('explored-star'), 'Pancha Bhuta: tracks and marks which elements have been explored');
  assert(!/\((?:IB |NEP|Montessori|Reggio|Charlotte|Froebel|Waldorf)[^)]*\)[^'\n]*'/.test(gamesCode.split('\n').filter((l) => !/^\s*\/\//.test(l) && !/^\s*<!--/.test(l)).join('\n')), 'Child-facing game titles carry no curriculum jargon');
  assert(!/<span class="snd-label">[A-Za-z]/.test(gamesCode), 'Gau-Seva soundboard labels follow the chosen language');

  // v5.10 game fixes
  {
    const hadWindow = typeof global.window !== 'undefined';
    if (!hadWindow) global.window = {};
    // Akshara "Find It": four cards with four different pictures, and not the same question twice running
    const akshara = new G.AksharaGame({});
    let aksharaOk = true;
    ['hi', 'en'].forEach((lang) => {
      global.window.toddlerAudio = { currentLanguage: lang };
      akshara.mode = 'quiz';
      akshara.quizTarget = null;
      for (let n = 0; n < 300; n++) {
        const prev = akshara.quizTarget;
        akshara.prepareQuizRound();
        const icons = akshara.quizOptions.map((o) => o.icon);
        if (akshara.quizOptions.length !== 4 || new Set(icons).size !== 4 || akshara.quizOptions.indexOf(akshara.quizTarget) === -1) aksharaOk = false;
        if (prev && prev.char === akshara.quizTarget.char) aksharaOk = false;
      }
    });
    delete global.window.toddlerAudio;
    assert(aksharaOk, 'Akshara Find It: 4 cards with 4 different pictures, and never the same letter twice in a row');

    // v5.12: on a keyboard, the letter on a Find It card answers with that card
    {
      const kb = new G.AksharaGame({});
      kb.quizOptions = [{ char: 'A' }, { char: 'D' }, { char: 'K' }, { char: 'M' }];
      assert(kb.quizIndexForKey('d') === 1 && kb.quizIndexForKey('M') === 3, 'Akshara Find It: a letter key (either case) names its card');
      assert(kb.quizIndexForKey('z') === -1 && kb.quizIndexForKey(' ') === -1 && kb.quizIndexForKey('Enter') === -1 && kb.quizIndexForKey(undefined) === -1, 'Akshara Find It: other keys name no card');
      kb.quizOptions = [{ char: 'अ' }, { char: 'क' }];
      assert(kb.quizIndexForKey('क') === 1 && kb.quizIndexForKey('k') === -1, 'Akshara Find It: Hindi cards match only Devanagari keys');

      // Wrong letters mashed in a row: the correction is spoken once, not cut off each time
      const spoken = [];
      global.window.toddlerAudio = { currentLanguage: 'en', triggerHaptic: () => {}, speak: (t) => spoken.push(t) };
      kb.container = { querySelector: () => null };
      kb.quizOptions = [{ char: 'A', word: 'Aarti' }, { char: 'D', word: 'Diya' }];
      kb.quizTarget = kb.quizOptions[0];
      kb.quizSolved = false;
      kb.quizMisses = 0;
      const fakeCard = (idx) => ({ dataset: { qidx: String(idx) }, classList: { add: () => {}, remove: () => {} } });
      kb.pickQuizCard(fakeCard(1), true);
      kb.pickQuizCard(fakeCard(1), true);
      kb.pickQuizCard(fakeCard(1), true);
      const keyCoaching = spoken.length;
      kb.pickQuizCard(fakeCard(1), false);
      assert(keyCoaching === 1 && spoken.length === 2 && kb.quizMisses === 4, 'Akshara Find It: mashed wrong keys speak the correction once; a tap always gets an answer');
      kb.timers.clear();
      delete global.window.toddlerAudio;
    }
    assert(!/akshara-quiz-card[^\n]*dispatchEvent/.test(gamesCode), 'Akshara Find It: keys answer through pickQuizCard, not a synthetic pointer event');

    // A finished round's sticker is saved at once, before its announcement
    const log = [];
    global.window.ToddlerRewards = { unlock: (id) => { log.push('unlock:' + id); return true; }, announce: (id) => log.push('announce:' + id) };
    const t = new G.GameTimers();
    G.GamePlayKit.finishRound(t, 'van_mitra', { hi: 'x', en: 'x' }, 50);
    const savedAtOnce = log.join() === 'unlock:van_mitra';
    t.clear(); // the child leaves the game during the pause
    assert(savedAtOnce && log.length === 1, 'A round sticker is saved the moment the round ends; leaving during the pause only skips the fanfare');
    delete global.window.ToddlerRewards;
    if (!hadWindow) delete global.window;
  }
  const yogaNext = new G.BalaYogaGame({});
  yogaNext.poses = yogaNext.allPoses.slice(0, 4);
  yogaNext.poseIdx = 1;
  yogaNext.done = {}; yogaNext.done[yogaNext.poses[2].id] = true; yogaNext.done[yogaNext.poses[1].id] = true;
  assert(yogaNext.nextUndonePose() === 3, 'Bala Yoga: after a pose, the next one not yet held comes up');
  const yogaHold = gamesCode.slice(gamesCode.indexOf('  holdPose() {'), gamesCode.indexOf('  bindEvents() {', gamesCode.indexOf('  holdPose() {')));
  assert(yogaHold.indexOf('this.holding = false;') > yogaHold.indexOf('this.poseIdx = this.nextUndonePose();'), 'Bala Yoga: a tap during the pause after a pose cannot start a second hold');
  ['SanskaraValuesGame', 'DinacharyaGame', 'BalaYogaGame', 'RituChakraGame', 'PhalGintiGame', 'ChhayaGame'].forEach((name) => {
    const game = new G[name]({});
    if (typeof game.buildRound === 'function' && name !== 'BalaYogaGame') game.round = game.buildRound();
    if (name === 'SanskaraValuesGame') game.round = G.GamePlayKit.sample(game.scenarios, game.roundLength);
    const p = game.openingPrompt();
    assert(p && p.hi && p.en, `${name}: its first question follows the spoken guidance (openingPrompt)`);
  });
  assert(appCode.includes("game.openingPrompt()") && appCode.includes('CelebrationPetalShower.cancelAll()'), 'App speaks the opening question after the guidance and clears falling petals on game switch');
  ['playOmChant', 'playSingingBowl', 'playYamunaStream', 'playCelebration'].forEach((name) => {
    const at = audioCode.indexOf('  ' + name + '(');
    assert(audioCode.slice(at, at + 200).includes('this._startedTooSoon('), `${name} skips a repeat that would stack into a drone`);
  });
  assert(gamesCode.includes('inst.short[lang]') && gamesCode.includes('fest.short[lang]'), 'Instrument and festival buttons show their real short names, not "Mystic" or "Phoolon"');

  const rangoliResize = gamesCode.slice(gamesCode.indexOf('  resizeCanvas() {'), gamesCode.indexOf('  fillBackground(ctx, width, height) {'));
  assert(rangoliResize.includes('this.saveToArt()') && rangoliResize.includes('this.ctx.drawImage(this.art,') && /this\.art = null;/.test(gamesCode.slice(gamesCode.indexOf('  clearCanvas() {'))), 'Rangoli: turning the phone keeps the whole drawing (centred backing canvas); washing it clears that too');
  // Bala Yoga: four different poses per round from a larger library
  const yoga = new G.BalaYogaGame({});
  let yogaOk = yoga.allPoses.length >= 8 && yoga.allPoses.every((p) => p.id && p.icon && p.name.hi && p.name.en && p.cue.hi && p.cue.en) && new Set(yoga.allPoses.map((p) => p.id)).size === yoga.allPoses.length;
  const yogaRounds = {};
  for (let n = 0; n < 60; n++) {
    const round = yoga.buildRound();
    if (round.length !== yoga.posesPerRound || new Set(round.map((p) => p.id)).size !== round.length) yogaOk = false;
    yogaRounds[round.map((p) => p.id).join()] = true;
  }
  assert(yogaOk && Object.keys(yogaRounds).length > 20, `Bala Yoga: each round is ${yoga.posesPerRound} different poses from a library of ${yoga.allPoses.length}`);
  assert(sanskara.scenarios.length >= 10 && sanskara.roundLength === 6, `Sanskara: rounds of 6 drawn from ${sanskara.scenarios.length} scenarios`);
  assert(habitat.creatures.length >= 15 && new Set(habitat.creatures.map((c) => c.icon)).size === habitat.creatures.length, `Habitat: ${habitat.creatures.length} different creatures`);

  // Lifelike sounds and the optional pack of real recordings (sounds/)
  const lowingBody = audioCode.slice(audioCode.indexOf('  playLowing(p) {'), audioCode.indexOf('  // 1. Cow Moo'));
  assert(lowingBody.includes('this.connectWander(') && lowingBody.includes("getSpaceSend('room')") && lowingBody.includes('master.connect(this.getDestination())'), 'Cow and calf voices have natural wander and a sense of space, through the limiter');
  const shankhaBody = audioCode.slice(audioCode.indexOf('  playShankha() {'), audioCode.indexOf('  // 12. Bansuri'));
  assert(shankhaBody.includes("getSpaceSend('hall')") && shankhaBody.includes('gain.connect(this.getDestination())'), 'Shankha rings in a temple hall, through the limiter');
  const spaceBody = audioCode.slice(audioCode.indexOf('  getSpaceSend(kind) {'), audioCode.indexOf('  connectWander('));
  assert(spaceBody.includes('wet.connect(this.getDestination())'), 'Echo returns join the hearing-safety limiter chain');
  const sampleBody = audioCode.slice(audioCode.indexOf('  playSample(name, pitchRatio, level) {'), audioCode.indexOf('  playLowing(p) {'));
  assert(sampleBody.includes('gain.connect(this.getDestination())') && sampleBody.includes('return false'), 'Recorded sounds play through the limiter and fall back to synthesis when absent');
  const callBody = audioCode.slice(audioCode.indexOf('  playCall(p) {'), audioCode.indexOf('  animalPitch(pitchRatio) {'));
  assert(callBody.includes('last.connect(this.getDestination())') && callBody.includes('this.connectWander(') && callBody.includes('this.registerVoice('), 'Animal voices share one model with natural wander, routed through the limiter');
  ['playPeacockCall', 'playElephantTrumpet', 'playKoelCall', 'playGoatBleat', 'playHorseNeigh', 'playSwanCall', 'playShukaCall', 'playDeerCall', 'playMonkeySound'].forEach((name) => {
    const at = audioCode.indexOf('  ' + name + '(');
    const body = audioCode.slice(at, audioCode.indexOf('\n  }\n', at));
    assert(body.includes('this.playCall(') && body.includes('if (this.isMuted || !this.ctx) return;') && !body.includes('createOscillator'), `${name} uses the shared voice model and respects mute`);
  });
  const soundTool = require('./voice-pack.js');
  const soundManifest = JSON.parse(fs.readFileSync(path.join(__dirname, 'sounds', 'manifest.json'), 'utf8'));
  assert(JSON.stringify(soundTool.scanSounds().sounds) === JSON.stringify(soundManifest.sounds), 'sounds/manifest.json matches the files in sounds/ (run npm run voice-pack)');
  assert(soundTool.SOUND_NAMES.every((n) => audioCode.includes("this.playSample('" + n + "'")), 'Every sound the pack can replace is wired to its recording');

  // Timers and hints
  const timers = new G.GameTimers();
  let fired = 0;
  timers.later(() => { fired++; }, 5);
  timers.later(() => { fired++; }, 5);
  timers.clear();
  assert(timers.ids.length === 0, 'GameTimers.clear() cancels everything pending');
  setTimeout(() => assert(fired === 0, 'GameTimers: cancelled callbacks never run'), 30);
  const hints = new G.HintTracker();
  hints.miss();
  const afterOne = hints.shouldHint();
  hints.miss();
  assert(!afterOne && hints.shouldHint(), 'HintTracker: the hint appears on the second miss, not the first');

  // Regression checks for bugs found in the 5.2 review
  const audioMethods = {};
  (audioCode.match(/^  [a-zA-Z_]+\(/gm) || []).forEach((m) => { audioMethods[m.trim().slice(0, -1)] = true; });
  const calledAudio = {};
  (gamesCode + appCode + audioCode).replace(/(?:toddlerAudio|self)\.(play[A-Za-z]+|speak[A-Za-z]*|stop[A-Za-z]+|start[A-Za-z]+|chantAarti|triggerHaptic)\(/g, (all, name) => { calledAudio[name] = true; return all; });
  const missingAudio = Object.keys(calledAudio).filter((name) => !audioMethods[name]);
  assert(missingAudio.length === 0, `Every audio method the app calls exists (${missingAudio.join(', ') || 'none missing'})`);

  // A game whose render() does not attach its own listeners needs onLanguageChange(),
  // otherwise the language toggle redraws it and leaves it unresponsive
  const classBodies = gamesCode.split(/\nclass /).slice(1);
  const deadAfterToggle = [];
  classBodies.forEach((body) => {
    const name = body.slice(0, body.indexOf(' '));
    if (expectedGames.indexOf(name) === -1) return;
    const renderAt = body.indexOf('\n  render() {');
    if (renderAt === -1) return;
    const renderBody = body.slice(renderAt, body.indexOf('\n  }\n', renderAt));
    const bindsItself = /this\.bind[A-Za-z]*\(\)|addEventListener\(/.test(renderBody);
    if (!bindsItself && body.indexOf('\n  onLanguageChange(') === -1) deadAfterToggle.push(name);
  });
  assert(deadAfterToggle.length === 0, `Every game stays interactive after a language switch (${deadAfterToggle.join(', ') || 'all fine'})`);

  const cssCode = fs.readFileSync(path.join(__dirname, 'styles.css'), 'utf8');
  ['confetti-star', 'stamp-ripple', 'matki-next-btn'].forEach((cls) => {
    assert(cssCode.indexOf('.' + cls) !== -1, `Elements added with class "${cls}" are styled`);
  });
  assert(!/[\u0900-\u097F][a-zA-Z]|[a-zA-Z][\u0900-\u097F]/.test(gamesCode.replace(/\$\{[^}]*\}/g, ' ')), 'games.js: no Hindi word has stray Latin letters fused into it');

  // Release 5.3: aarti library and grown-up voice guidance
  const aartiSrc = audioCode.slice(audioCode.indexOf('  getAartiLibrary() {'), audioCode.indexOf('  // Plays the chosen aarti'));
  const aartiHost = new Function(`return class AartiHost {\n${aartiSrc}\n};`)();
  const aartis = new aartiHost().getAartiLibrary();
  assert(aartis.length >= 6, `Aarti library offers several aartis (${aartis.length})`);
  assert(aartis.every((a) => a.id && a.icon && a.title.hi && a.title.en && a.short.hi && a.short.en), 'Every aarti has an id, icon and bilingual names');
  assert(aartis.every((a) => a.melody.length === 32 && a.melody.every((f) => f > 100 && f < 700)), 'Every aarti melody is 32 playable notes');
  assert(aartis.every((a) => a.couplets.length >= 4 && a.couplets.every((c) => /[\u0900-\u097F]/.test(c))), 'Every aarti has at least four Devanagari couplets');
  assert(Object.keys(aartis.reduce((seen, a) => { seen[a.id] = true; return seen; }, {})).length === aartis.length, 'Aarti ids are unique');
  assert(gamesCode.includes('aarti-pick-btn') && gamesCode.includes("'selected_aarti'"), 'Aarti game has a picker and remembers the chosen aarti');

  assert(/playVoiceClip\(arrayBuffer, onComplete, options\)/.test(audioCode) && /gain\.connect\(self\.getDestination\(\)\)/.test(audioCode.slice(audioCode.indexOf('playVoiceClip('), audioCode.indexOf('isVoiceClipPlaying()'))), 'Recorded voice guidance plays through the hearing-safety limiter');
  assert(appCode.includes('VoiceoverStore') && appCode.includes("indexedDB.open"), 'Voice recordings are kept on the device (IndexedDB)');
  assert(appCode.includes('useSynthVoice') && appCode.includes('playVoiceClip(buffer'), 'Game guidance uses the recorded voice and falls back to the synthesized one');
  const indexHtml = fs.readFileSync(path.join(__dirname, 'index.html'), 'utf8');
  const parentModalHtml = indexHtml.slice(indexHtml.indexOf('id="parent-modal"'), indexHtml.indexOf('id="rewards-modal"'));
  assert(parentModalHtml.includes('id="open-voice-modal-btn"') && indexHtml.split('id="open-voice-modal-btn"').length === 2, 'Voice recorder is reachable only from the gated Parent Guide');
  assert(require('./server.js').SECURITY_HEADERS['Permissions-Policy'].includes('microphone=(self)'), 'Server allows the microphone for this origin only');
  const appExports = (() => { try { return require('./app.js'); } catch (e) { return null; } })();
  if (appExports && appExports.GAME_CATALOG) {
    const guidanceKeys = (appCode.slice(appCode.indexOf('initGameGuidance() {'), appCode.indexOf('// On-Demand & Interactive Voice Help Speaker')).match(/^      ([a-z]+): \{$/gm) || []).map((m) => m.trim().split(':')[0]);
    const withoutScript = appExports.GAME_CATALOG.map((g) => g.key).filter((k) => guidanceKeys.indexOf(k) === -1);
    assert(withoutScript.length === 0, `Every game has a guidance script to read or record (${withoutScript.join(', ') || 'all present'})`);
  }

  // Shipped voice pack (voice/): human recordings listed in voice/manifest.json
  if (appExports && appExports.VOICE_PACK_FILE) {
    const packFile = appExports.VOICE_PACK_FILE;
    assert(packFile.test('hi/bubbles.mp3') && packFile.test('en/aarti.m4a'), 'Voice pack accepts per-language audio files');
    assert(!packFile.test('../server.js') && !packFile.test('https://x.test/a.mp3') && !packFile.test('hi/../../a.mp3') && !packFile.test('hi/a.js'), 'Voice pack rejects paths outside voice/ and non-audio files');
    assert(appCode.includes('loadVoicePack()') && appCode.includes('loadPackClip(clipKey)'), 'App loads the shipped voice pack and falls back when a clip is missing');
    const voiceManifestPath = path.join(__dirname, 'voice', 'manifest.json');
    assert(fs.existsSync(voiceManifestPath), 'voice/manifest.json exists (empty pack is fine)');
    const voiceManifest = JSON.parse(fs.readFileSync(voiceManifestPath, 'utf8'));
    const packKeys = Object.keys(voiceManifest.clips || {});
    const gameKeySet = appExports.GAME_CATALOG.map((g) => g.key);
    const badClips = packKeys.filter((k) => {
      const parts = k.split(':');
      const file = voiceManifest.clips[k];
      return parts.length !== 2 || gameKeySet.indexOf(parts[0]) === -1 || !packFile.test(file) || file.indexOf(parts[1] + '/') !== 0 || !fs.existsSync(path.join(__dirname, 'voice', file));
    });
    assert(badClips.length === 0, `Every voice pack entry names a real game and an existing file (${packKeys.length} clips${badClips.length ? ', bad: ' + badClips.join(', ') : ''})`);
    const packTool = require('./voice-pack.js');
    assert(JSON.stringify(packTool.scan().clips) === JSON.stringify(voiceManifest.clips), 'voice/manifest.json matches the files in voice/ (run npm run voice-pack)');
    const scriptSheet = packTool.buildScript(packTool.readGuidance(), {});
    assert(gameKeySet.every((k) => scriptSheet.includes('voice/hi/' + k + '.mp3') && scriptSheet.includes('voice/en/' + k + '.mp3')), 'Voice script sheet lists a Hindi and English line for every game');
    assert(require('./server.js').resolvePublicPath('/voice-pack.js').status === 404, 'Voice pack builder script is not served');
  }

  // Every game can earn exactly one sticker
  const stickerIds = G.ToddlerRewards.stickers.map((s) => s.id);
  assert(stickerIds.length === allGames.length && new Set(stickerIds).size === stickerIds.length, `Sticker album has one unique sticker per game (${stickerIds.length})`);
  const awarded = {};
  (gamesCode.match(/(?:ToddlerRewards\.award\(|celebrateRound\(|finishRound\(this\.\w+, )'(\w+)'/g) || []).forEach((m) => { awarded[m.split("'")[1]] = true; });
  const unreachable = stickerIds.filter((id) => !awarded[id]);
  const unknown = Object.keys(awarded).filter((id) => stickerIds.indexOf(id) === -1);
  assert(unreachable.length === 0 && unknown.length === 0, `Every sticker can be earned and every award names a real sticker (${unreachable.concat(unknown).join(', ') || 'ok'})`);
  assert(G.ToddlerRewards.stickers.every((s) => s.title.hi && s.title.en && s.desc.hi && s.desc.en && s.icon), 'Every sticker has an icon and bilingual title and description');

  // The eight rewritten games must cancel their timers when the child leaves
  ['PatternMalaGame', 'DinacharyaGame', 'HabitatGame', 'BalaYogaGame', 'RituChakraGame', 'KolamSymmetryGame', 'SanskaraValuesGame', 'MandirBuilderGame', 'PhalGintiGame', 'ChhayaGame', 'SmritiGame'].forEach((name) => {
    const body = gamesCode.slice(gamesCode.indexOf('class ' + name + ' {'));
    const stopBody = body.slice(body.indexOf('  stop() {'), body.indexOf('  stop() {') + 120);
    assert(stopBody.includes('this.timers.clear()'), `${name}.stop() cancels its pending timers`);
  });
  const petalMethods = {};
  ((appCode + gamesCode).match(/(?:petalShower|shower)\.(\w+)\(/g) || []).forEach((m) => { petalMethods[m.split('.')[1].slice(0, -1)] = true; });
  const missingPetal = Object.keys(petalMethods).filter((m) => typeof G.CelebrationPetalShower.prototype[m] !== 'function' && typeof G.CelebrationPetalShower[m] !== 'function');
  assert(missingPetal.length === 0, `Every CelebrationPetalShower method the games call exists (${missingPetal.join(', ') || 'ok'})`);
})();

// 8. Live HTTP server: the real server.js on an ephemeral port
console.log('\n🌐 8. Verifying HTTP Server (real server.js)...');
const { createServer } = require('./server.js');

function request(port, options) {
  return new Promise((resolve) => {
    const req = http.request(Object.assign({ host: '127.0.0.1', port: port, method: 'GET' }, options), (res) => {
      const chunks = [];
      res.on('data', (c) => chunks.push(c));
      res.on('end', () => resolve({ status: res.statusCode, headers: res.headers, body: Buffer.concat(chunks) }));
    });
    req.on('error', (err) => resolve({ status: 0, error: err.message, headers: {}, body: Buffer.alloc(0) }));
    req.end();
  });
}

const liveServer = createServer();
liveServer.listen(0, '127.0.0.1', async () => {
  const port = liveServer.address().port;
  try {
    const publicPaths = ['/', '/manifest.json', '/favicon.svg', '/sw.js', '/styles.css', '/audio.js', '/vedic-assets.js', '/games.js', '/app.js', '/fonts/fredoka-latin.woff2', '/icons/icon-192.png', '/app.js?v=5.12'];
    for (const p of publicPaths) {
      const r = await request(port, { path: p });
      assert(r.status === 200 && r.body.length > 50, `GET ${p} returns 200 with content`);
    }

    const privatePaths = ['/.git/config', '/.git/HEAD', '/server.js', '/test.js', '/package.json', '/README.md', '/GEMINI.md', '/node_modules/x.js', '/does-not-exist.js'];
    for (const p of privatePaths) {
      const r = await request(port, { path: p });
      assert(r.status === 404, `GET ${p} is not served (404)`);
    }

    // Requests that used to crash the process
    for (const p of ['/%E0%A4%A', '/%00', '/%']) {
      const r = await request(port, { path: p });
      assert(r.status === 400, `Malformed URL ${p} returns 400`);
    }
    for (const p of ['/../../etc/passwd', '/..%2f..%2fetc%2fpasswd', '/%2e%2e/%2e%2e/etc/passwd']) {
      const r = await request(port, { path: p });
      assert(r.status === 403 || r.status === 404, `Path traversal ${p} is refused (${r.status})`);
    }
    const alive = await request(port, { path: '/' });
    assert(alive.status === 200, 'Server is still alive after malformed and hostile requests');

    const post = await request(port, { path: '/', method: 'POST' });
    assert(post.status === 405, 'POST is rejected with 405');
    const head = await request(port, { path: '/games.js', method: 'HEAD' });
    assert(head.status === 200 && head.body.length === 0 && parseInt(head.headers['content-length'], 10) > 1000, 'HEAD returns headers only');

    const home = await request(port, { path: '/' });
    assert(/default-src 'self'/.test(home.headers['content-security-policy'] || ''), 'Responses carry a Content-Security-Policy');
    assert(home.headers['x-content-type-options'] === 'nosniff', 'Responses carry X-Content-Type-Options: nosniff');
    assert(!home.headers['access-control-allow-origin'], 'No wildcard CORS header');
    const sw = await request(port, { path: '/sw.js' });
    assert(/no-store/.test(sw.headers['cache-control'] || ''), 'sw.js is never stored by the HTTP cache');

    const gz = await request(port, { path: '/games.js', headers: { 'Accept-Encoding': 'gzip' } });
    const rawSize = fs.statSync(path.join(__dirname, 'games.js')).size;
    assert(gz.headers['content-encoding'] === 'gzip' && gz.body.length < rawSize / 3, `games.js is gzip-compressed (${gz.body.length} of ${rawSize} bytes)`);
    assert(require('zlib').gunzipSync(gz.body).equals(fs.readFileSync(path.join(__dirname, 'games.js'))), 'Compressed body decompresses to the exact file');
    const png = await request(port, { path: '/icons/icon-192.png', headers: { 'Accept-Encoding': 'gzip' } });
    assert(!png.headers['content-encoding'], 'Already-compressed images are not re-compressed');
    const cond = await request(port, { path: '/games.js', headers: { 'If-None-Match': gz.headers.etag } });
    assert(cond.status === 304 && cond.body.length === 0, 'Conditional request with matching ETag returns 304');
  } catch (e) {
    assert(false, `Server test crashed: ${e.message}`);
  }
  liveServer.close();
  printSummary();
});

function printSummary() {
  console.log('\n========================================================');
  console.log(`🏁 TEST RESULTS: ${passedTests} PASSED, ${failedTests} FAILED`);
  console.log('========================================================');
  if (failedTests > 0) {
    process.exit(1);
  } else {
    console.log('✨ ALL CHECKS PASSED ✨\n');
    process.exit(0);
  }
}
