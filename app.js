/**
 * Bala Gopala & Sandipani Gurukul - Main Application Controller (Commercial Grade)
 * Featuring Toddler Lock, Parent Gate, Screen-Time Manager,
 * Kanha's Ghungroo Footstep Trails, and Infant-Safe Multitouch Sensory Response.
 */

// ==========================================================================
// COMMERCIAL TODDLER INPUT FILTER (Palm Slap Rejection & Tremor Tolerance)
// ==========================================================================
class ToddlerInputFilter {
  static isPalmSlap(e) {
    if (!e) return false;
    // Discard touch events where contact width/height indicates palm or wrist resting on screen
    if (typeof e.width === 'number' && e.width > 65) return true;
    if (typeof e.height === 'number' && e.height > 65) return true;
    return false;
  }
}

// ==========================================================================
// GAME CATALOG — the single source of truth for every game's icon, bilingual
// name, sidebar subtitle and inactivity hint. Add a game here once and the
// navbar pill, sidebar, counters and guidance nudge all pick it up.
// ==========================================================================
const GAME_CATALOG = [
  { key: 'bubbles', icon: '🍯', name: { hi: 'माखन मटकी', en: 'Makhan Pop' }, sub: { hi: 'मटकी फोड़ें व माखन निकालें', en: 'Butter Pots & Churning' }, hint: { hi: 'मटकी छुओ और माखन निकालो! 🍯', en: 'Tap the pot to pop sweet butter! 🍯' } },
  { key: 'peekaboo', icon: '🐮', name: { hi: 'गऊ सेवा', en: 'Gau-Seva' }, sub: { hi: 'पवित्र गऊ व नन्हा बछड़ा', en: 'Holy Cow & Calf Peekaboo' }, hint: { hi: 'गऊ मैया को पुकारो! 🐮', en: 'Call holy Gau Mata! 🐮' } },
  { key: 'xylophone', icon: '🪈', name: { hi: 'बांसुरी व जल', en: 'Bansuri & Jal' }, sub: { hi: 'शास्त्रीय राग व जल तरंग', en: 'Classical Ragas & Water Bowls' }, hint: { hi: 'बांसुरी बजाओ! 🪈', en: 'Play sweet bansuri notes! 🪈' } },
  { key: 'aarti', icon: '🪔', name: { hi: 'संध्या आरती', en: 'Sandhya Aarti' }, sub: { hi: 'दीपक ज्योति व घंटी नाद', en: 'Diya Circular Offering' }, hint: { hi: 'दीपक को घुमाएं! 🪔', en: 'Wave the golden aarti diya! 🪔' } },
  { key: 'shapes', icon: '🪷', name: { hi: 'पुष्पार्चना', en: 'Pushparchana' }, sub: { hi: 'पुष्प आकार व रंग मिलान', en: 'Flower Shape & Color Match' }, hint: { hi: 'पुष्प को कान्हा पर सजाएं! 🪷', en: 'Offer flowers to Kanha! 🪷' } },
  { key: 'sparkles', icon: '✨', name: { hi: 'दिव्य रंगोली', en: 'Divya Rangoli' }, sub: { hi: 'दीपक ज्योति व प्रकाश रेखा', en: 'Glowing Light Painting' }, hint: { hi: 'उंगली से रंगोली बनाएं! ✨', en: 'Draw glowing patterns! ✨' } },
  { key: 'shringar', icon: '👑', name: { hi: 'कान्हा श्रृंगार', en: 'Shringar' }, sub: { hi: 'स्नान, चन्दन व मोर पंख', en: 'Sacred Snana & Royal Adornment' }, hint: { hi: 'कान्हा को मोर पंख पहनाएं! 👑', en: 'Adorn Kanha with love! 👑' } },
  { key: 'akshara', icon: '🔤', name: { hi: 'दिव्य अक्षर', en: 'Akshara' }, sub: { hi: 'अ आ इ ई, A-Z व १-१० गिनती', en: 'Devanagari/English & 1-10 Counting' }, hint: { hi: 'अक्षर छुओ और सुनो! 🔤', en: 'Touch any letter to hear it! 🔤' } },
  { key: 'prakriti', icon: '🌿', name: { hi: 'प्रकृति सेवा', en: 'Prakriti Care' }, sub: { hi: 'तुलसी सिंचन व ४-रंग टोकरी', en: 'Tulsi Nurture & 4-Color Sort' }, hint: { hi: 'तुलसी मैया को जल दें! 🌿', en: 'Nurture holy Tulsi! 🌿' } },
  { key: 'dhyana', icon: '🧘', name: { hi: 'ध्यान व भाव', en: 'Mindfulness' }, sub: { hi: 'कमल प्राणायाम व ५ पावन भाव', en: 'Mindful Breathing & 5 Sacred Emotions' }, hint: { hi: 'कमल के साथ गहरी सांस लें! 🧘', en: 'Breathe gently with the lotus! 🧘' } },
  { key: 'matki', icon: '🏺', name: { hi: 'मटकी शिखर', en: 'Matki Tower' }, sub: { hi: 'मोंटेसरी आकार व संतुलन', en: 'Montessori Pink Tower Seriation' }, hint: { hi: 'मटकी जोड़कर शिखर बनाएं! 🏺', en: 'Stack pots to build tower! 🏺' } },
  { key: 'bhuta', icon: '🌍', name: { hi: 'पंच महाभूत', en: 'Pancha Bhuta' }, sub: { hi: 'पृथ्वी, जल, अग्नि, वायु, आकाश', en: 'Earth, Water, Fire, Air & Space' }, hint: { hi: 'पंच तत्वों को छुएं! 🌍', en: 'Explore sacred elements! 🌍' } },
  { key: 'utsava', icon: '🪢', name: { hi: 'उत्सव व झूला', en: 'Festivals' }, sub: { hi: 'जन्माष्टमी झूला व फूलों की होली', en: 'Janmashtami Swing & Holi Flowers' }, hint: { hi: 'कान्हा का झूला झुलाएं! 🪢', en: "Gently swing Kanha's jhula! 🪢" } },
  { key: 'vadya', icon: '🪕', name: { hi: 'दिव्य वाद्य', en: 'Instruments' }, sub: { hi: 'वीणा, मृदंग, बांसुरी व मंजीरा', en: 'Veena, Mridangam & Manjira Taal' }, hint: { hi: 'वीणा या मृदंग बजाओ! 🪕', en: 'Play holy Veena or Mridangam! 🪕' } },
  { key: 'pattern', icon: '📿', name: { hi: 'माला क्रम', en: 'Pattern Mala' }, sub: { hi: 'मोंटेसरी क्रम व तर्क', en: 'Montessori Sequencing & Logic' }, hint: { hi: 'अगला मोती चुनो! 📿', en: 'Pick the next bead! 📿' } },
  { key: 'dinacharya', icon: '🌞', name: { hi: 'दिनचर्या', en: 'Dinacharya' }, sub: { hi: 'सुबह से रात की अच्छी आदतें', en: 'Practical Life Daily Routine' }, hint: { hi: 'अगली अच्छी आदत चुनो! 🌞', en: 'Choose the next good habit! 🌞' } },
  { key: 'habitat', icon: '🏞️', name: { hi: 'प्रकृति आवास', en: 'Habitats' }, sub: { hi: 'कौन कहाँ रहता है?', en: 'IB Inquiry: Who Lives Where?' }, hint: { hi: 'बताओ, यह कहाँ रहता है? 🏞️', en: 'Where does this friend live? 🏞️' } },
  { key: 'yoga', icon: '🤸', name: { hi: 'बाल योग', en: 'Bala Yoga' }, sub: { hi: 'पशु-पक्षी योगासन', en: 'NEP Panchakosha Animal Poses' }, hint: { hi: 'कान्हा के साथ योग करो! 🤸', en: 'Stretch with Kanha! 🤸' } },
  { key: 'ritu', icon: '🌦️', name: { hi: 'ऋतु चक्र', en: 'Ritu-Chakra' }, sub: { hi: 'भारत की ६ पावन ऋतुएँ', en: 'Waldorf 6 Vedic Seasons' }, hint: { hi: 'कोई ऋतु छुओ और सुनो! 🌦️', en: 'Tap a season to hear it! 🌦️' } },
  { key: 'kolam', icon: '💠', name: { hi: 'दिव्य कोलम', en: 'Divya Kolam' }, sub: { hi: 'चार दिशा दर्पण रंगोली', en: 'Reggio 4-Way Mirror Symmetry' }, hint: { hi: 'बिन्दु छूकर कोलम बनाओ! 💠', en: 'Tap the dots to draw a kolam! 💠' } },
  { key: 'sanskara', icon: '💖', name: { hi: 'दिव्य संस्कार', en: 'Sanskara' }, sub: { hi: 'दया, अहिंसा व बाँटना', en: 'Kindness, Ahimsa & Sharing' }, hint: { hi: 'प्यार भरा काम चुनो! 💖', en: 'Choose the kind action! 💖' } },
  { key: 'mandir', icon: '🛕', name: { hi: 'मन्दिर शिल्प', en: 'Mandir Builder' }, sub: { hi: 'आकार जोड़कर मन्दिर बनाओ', en: 'Froebel Shapes & Architecture' }, hint: { hi: 'आकार जोड़कर मन्दिर बनाओ! 🛕', en: 'Stack shapes to build the temple! 🛕' } },
  { key: 'ginti', icon: '🥭', name: { hi: 'फल गिनती', en: 'Phal Ginti' }, sub: { hi: 'फल गिनो, अंक चुनो (१-९)', en: 'Count Fruits & Pick the Number' }, hint: { hi: 'हर फल को छूकर गिनो! 🥭', en: 'Tap each fruit to count! 🥭' } },
  { key: 'chhaya', icon: '🌗', name: { hi: 'छाया खेल', en: 'Chhaya Khel' }, sub: { hi: 'यह किसकी छाया है?', en: 'Whose Shadow Is This?' }, hint: { hi: 'छाया का आकार देखो और मित्र चुनो! 🌗', en: 'Look at the shadow and pick the friend! 🌗' } },
  { key: 'smriti', icon: '🎴', name: { hi: 'स्मृति जोड़ी', en: 'Smriti Jodi' }, sub: { hi: 'एक जैसे पत्तों की जोड़ी', en: 'Memory Matching Pairs' }, hint: { hi: 'दो पत्ते पलटो और जोड़ी ढूँढो! 🎴', en: 'Turn two cards and find the pair! 🎴' } }
];

const GAME_CATALOG_BY_KEY = {};
GAME_CATALOG.forEach(function (entry) { GAME_CATALOG_BY_KEY[entry.key] = entry; });

// Modals that close on Escape or a tap on the dimmed backdrop (the start and
// screen-time-finished overlays are deliberately not dismissible this way).
const DISMISSIBLE_MODAL_IDS = ['parent-gate-modal', 'timer-modal', 'voice-modal', 'parent-modal', 'rewards-modal', 'story-modal'];

// ==========================================================================
// VOICE GUIDANCE STORE — a grown-up's own recordings of each game's "how to
// play" guidance, kept on this device only (IndexedDB), one per game and language.
// ==========================================================================
const VOICE_MAX_SECONDS = 30;
// Optional pre-recorded voice pack shipped with the app (see voice/README.md).
// voice/manifest.json maps "game:lang" to an audio file inside voice/.
const VOICE_PACK_DIR = 'voice/';
const VOICE_PACK_FILE = /^(hi|en)\/[a-z0-9_-]+\.(mp3|m4a|ogg|wav)$/;

const VoiceoverStore = {
  DB_NAME: 'bala_gopala_voice',
  STORE: 'clips',
  _db: null,

  keyFor: function (gameKey, lang) {
    return gameKey + ':' + lang;
  },

  open: function () {
    if (this._db) return Promise.resolve(this._db);
    const self = this;
    return new Promise(function (resolve, reject) {
      if (typeof indexedDB === 'undefined' || !indexedDB) { reject(new Error('no-indexeddb')); return; }
      let req;
      try {
        req = indexedDB.open(self.DB_NAME, 1);
      } catch (e) { reject(e); return; }
      req.onupgradeneeded = function () {
        if (!req.result.objectStoreNames.contains(self.STORE)) req.result.createObjectStore(self.STORE);
      };
      req.onsuccess = function () { self._db = req.result; resolve(self._db); };
      req.onerror = function () { reject(req.error || new Error('indexeddb-open-failed')); };
    });
  },

  _run: function (mode, work) {
    const self = this;
    return this.open().then(function (db) {
      return new Promise(function (resolve, reject) {
        const tx = db.transaction(self.STORE, mode);
        const req = work(tx.objectStore(self.STORE));
        tx.oncomplete = function () { resolve(req ? req.result : undefined); };
        tx.onerror = function () { reject(tx.error || new Error('indexeddb-failed')); };
        tx.onabort = function () { reject(tx.error || new Error('indexeddb-aborted')); };
      });
    });
  },

  keys: function () {
    return this._run('readonly', function (store) { return store.getAllKeys(); });
  },
  get: function (key) {
    return this._run('readonly', function (store) { return store.get(key); });
  },
  put: function (key, arrayBuffer) {
    return this._run('readwrite', function (store) { return store.put(arrayBuffer, key); });
  },
  remove: function (key) {
    return this._run('readwrite', function (store) { return store.delete(key); });
  }
};

class ToddlerApp {
  constructor() {
    this.stage = document.getElementById('game-stage');
    this.currentGame = null;
    this.currentGameKey = 'bubbles';
    this.isShantiMode = false;
    this.isChildLocked = false;
    this.lastFootstepTime = 0;
    this.footstepToggle = false;
    this.mashCount = 0;

    // Screen Time Timer state
    this.timerMinutes = 0;
    this.timerSecondsRemaining = 0;
    this.timerInterval = null;

    // Guided Daily Journey state (Curated 4-Step Routine: Pranam ➔ Montessori ➔ Music ➔ Shanti)
    this.isJourneyMode = false;
    this.journeySteps = ['aarti', 'matki', 'vadya', 'dhyana'];
    this.journeyStepIndex = 0;

    // Active Age Filter ('all', '1', '2', '3')
    this.currentAgeFilter = 'all';

    // Inactivity Guidance Helper ("Kanha's Guiding Star")
    this.inactivityTimer = null;

    // Parent Gate state
    this.gatePendingAction = null;
    this.gateCorrectAnswer = 0;
    this.gateLockedUntil = 0;
    this.gateCooldownTimer = null;

    // Screen-time deadline (wall clock, so a backgrounded tab cannot stretch the session)
    this.timerDeadline = 0;

    // Grown-up voice guidance: which recordings exist ("game:lang" -> true) and their audio once loaded
    this.voiceClips = {};
    // Pre-recorded voice pack shipped with the app ("game:lang" -> file URL)
    this.voicePack = {};
    this.voiceBuffers = {};
    this.voiceLang = 'hi';
    this.voiceRecording = null;
    this.voiceStream = null;

    this.games = {
      bubbles: BubbleGame,
      peekaboo: PeekabooGame,
      xylophone: XylophoneGame,
      aarti: AartiGame,
      shapes: ShapeMatchGame,
      sparkles: SparkleCanvasGame,
      shringar: ShringarGame,
      akshara: AksharaGame,
      prakriti: PrakritiGame,
      dhyana: DhyanaGame,
      matki: MatkiTowerGame,
      bhuta: PanchaBhutaGame,
      utsava: UtsavaGame,
      vadya: VadyaGame,
      pattern: PatternMalaGame,
      dinacharya: DinacharyaGame,
      habitat: HabitatGame,
      yoga: BalaYogaGame,
      ritu: RituChakraGame,
      kolam: KolamSymmetryGame,
      sanskara: SanskaraValuesGame,
      mandir: MandirBuilderGame,
      ginti: PhalGintiGame,
      chhaya: ChhayaGame,
      smriti: SmritiGame
    };

    // Commercial Memory Object Pools (Zero runtime GC stutter)
    this.footprintPool = (typeof ElementPool !== 'undefined') ? new ElementPool('kanha-footprint-trail', 25) : null;
    this.ripplePool = (typeof ElementPool !== 'undefined') ? new ElementPool('key-mash-ripple', 16) : null;

    this.initElements();
    this.initGameGuidance();
    this.restoreSavedPreferences();
    this.updateLanguageUI();
    this.bindEvents();
    this.bindHashRouting();
    this.bindBabyMashKeyboard();
    this.bindKanhaGhungrooFootsteps();
    this.bindSafetyGestures();
    this.bindModalDismissal();
    this.bindFullscreenState();
    this.bindVoiceGuidance();
    this.registerServiceWorker();
    this.resetInactivityGuidanceTimer();
  }

  getLang() {
    return (window.toddlerAudio && window.toddlerAudio.currentLanguage) ? window.toddlerAudio.currentLanguage : 'hi';
  }

  getGameCount() {
    return Object.keys(this.games).length;
  }

  restoreSavedPreferences() {
    if (!window.ToddlerPersistence) return;

    // 1. Language preference
    const savedLang = window.ToddlerPersistence.get('language', 'hi');
    if (window.toddlerAudio) {
      window.toddlerAudio.setLanguage(savedLang);
    }

    // 2. Audio Mute preference
    const isMuted = window.ToddlerPersistence.get('audio_muted', false);
    if (isMuted && window.toddlerAudio) {
      window.toddlerAudio.isMuted = true;
      if (this.muteBtn) {
        this.muteBtn.textContent = '🔇';
        this.muteBtn.title = 'Unmute Sound';
      }
    }

    // 3. Screen Time Limit preference
    const savedLimit = window.ToddlerPersistence.get('screen_time_limit', 0);
    if (savedLimit > 0) {
      this.timerMinutes = savedLimit;
      const optBtns = this.timerModal ? this.timerModal.querySelectorAll('.timer-opt-btn') : [];
      optBtns.forEach(btn => {
        const mins = parseInt(btn.dataset.minutes, 10);
        btn.classList.toggle('active', mins === savedLimit);
      });
    }

    // 4. Rewards Badges
    if (window.ToddlerRewards) {
      window.ToddlerRewards.updateNavbarBadge();
    }
  }

  initElements() {
    this.container = document.getElementById('app-container');
    this.topNavbar = document.getElementById('top-navbar');
    this.tabs = document.querySelectorAll('.tab-btn');
    this.muteBtn = document.getElementById('mute-btn');
    this.fullscreenBtn = document.getElementById('fullscreen-btn');
    this.startOverlay = document.getElementById('start-overlay');
    this.tapToPlayBtn = document.getElementById('tap-to-play-btn');
    this.startJourneyBtn = document.getElementById('start-journey-btn');

    // Sidebar Library & Controls
    this.sidebarToggleBtn = document.getElementById('sidebar-toggle-btn');
    this.sidebar = document.getElementById('games-sidebar');
    this.sidebarBackdrop = document.getElementById('sidebar-backdrop');
    this.sidebarCloseBtn = document.getElementById('sidebar-close-btn');
    this.activeGameIcon = document.getElementById('active-game-icon');
    this.activeGameName = document.getElementById('active-game-name');
    this.ageFilterPills = document.querySelectorAll('.age-filter-pill');

    // Voice Guidance On-Demand Controls
    this.voiceHelpBtn = document.getElementById('voice-help-btn');
    this.voiceHelpLabel = document.getElementById('voice-help-label');
    this.voiceHelpIcon = document.getElementById('voice-help-icon');

    // Guided Daily Journey Controls
    this.journeyQuickBtn = document.getElementById('journey-quick-btn');
    this.journeyStepBadge = document.getElementById('journey-step-badge');
    this.journeyHeroStartBtn = document.getElementById('journey-card-start-btn');
    this.journeyNextFloatingBtn = document.getElementById('journey-next-floating-btn');

    // Inactivity Guidance Nudge
    this.guidanceNudge = document.getElementById('kanha-guidance-nudge');
    this.nudgeText = document.getElementById('nudge-text');

    // Parent Modals
    this.parentGuideBtn = document.getElementById('parent-guide-btn');
    this.parentModal = document.getElementById('parent-modal');
    this.closeParentModal = document.getElementById('close-parent-modal');

    // Controls
    this.langToggleBtn = document.getElementById('lang-toggle-btn');
    this.langIndicator = document.getElementById('lang-indicator');
    this.shantiModeBtn = document.getElementById('shanti-mode-btn');

    // Child Lock
    this.childLockBtn = document.getElementById('child-lock-btn');
    this.floatingUnlockHandle = document.getElementById('floating-unlock-handle');

    // Parent Gate
    this.parentGateModal = document.getElementById('parent-gate-modal');
    this.closeGateModal = document.getElementById('close-gate-modal');
    this.gateQuestionText = document.getElementById('gate-question-text');
    this.gateMathQuestion = document.getElementById('gate-math-question');
    this.gateKeypad = document.getElementById('gate-keypad');

    // Screen Time Timer
    this.timerBtn = document.getElementById('timer-btn');
    this.timerModal = document.getElementById('timer-modal');
    this.closeTimerModal = document.getElementById('close-timer-modal');
    this.timerStatusPill = document.getElementById('timer-status-pill');
    this.timerCountdown = document.getElementById('timer-countdown');
    this.screenTimeDoneModal = document.getElementById('screen-time-done-modal');
    this.resumeScreenBtn = document.getElementById('resume-screen-btn');

    // Rewards & Sticker Album Controls
    this.rewardsBtn = document.getElementById('rewards-btn');
    this.rewardsModal = document.getElementById('rewards-modal');
    this.closeRewardsModal = document.getElementById('close-rewards-modal');
    this.stickersAlbumGrid = document.getElementById('stickers-album-grid');
    this.rewardsCountBadge = document.getElementById('rewards-count-badge');

    // Nature Ambience & Interactive Bala Lila Storyteller Controls
    this.ambienceBtn = document.getElementById('ambience-btn');
    this.storyBtn = document.getElementById('story-btn');
    this.storyModal = document.getElementById('story-modal');
    this.closeStoryModal = document.getElementById('close-story-modal');
    this.storyStageScene = document.getElementById('story-stage-scene');
    this.storyCaptionBox = document.getElementById('story-caption-box');
    this.storyPrevBtn = document.getElementById('story-prev-btn');
    this.storyListenBtn = document.getElementById('story-listen-btn');
    this.storyNextBtn = document.getElementById('story-next-btn');
    this.storyIndex = 0;
  }

  bindEvents() {
    // 1. Start Overlay Actions
    if (this.startJourneyBtn) {
      this.startJourneyBtn.addEventListener('pointerdown', (e) => {
        e.preventDefault();
        e.stopPropagation();
        this.startGuidedJourney();
      });
    }

    const unlockAndStart = (e) => {
      e.preventDefault();
      this.startGame();
    };
    if (this.tapToPlayBtn) {
      this.tapToPlayBtn.addEventListener('pointerdown', (e) => {
        e.preventDefault();
        e.stopPropagation();
        unlockAndStart(e);
      });
    }
    this.startOverlay.addEventListener('pointerdown', (e) => {
      // If tapped on the backdrop outside the card
      if (e.target === this.startOverlay) {
        unlockAndStart(e);
      }
    });

    // 2. Sidebar Library Drawer Toggle & Close
    if (this.sidebarToggleBtn) {
      this.sidebarToggleBtn.addEventListener('pointerdown', (e) => {
        e.preventDefault();
        if (this.isChildLocked) return;
        this.toggleSidebar();
      });
    }
    if (this.sidebarCloseBtn) {
      this.sidebarCloseBtn.addEventListener('pointerdown', (e) => {
        e.preventDefault();
        this.closeSidebar();
      });
    }
    if (this.sidebarBackdrop) {
      this.sidebarBackdrop.addEventListener('pointerdown', (e) => {
        e.preventDefault();
        this.closeSidebar();
      });
    }

    // 3. Age & Stage Filter Pills
    if (this.ageFilterPills) {
      this.ageFilterPills.forEach(pill => {
        pill.addEventListener('pointerdown', (e) => {
          e.preventDefault();
          this.filterGamesByAge(pill.dataset.filter);
        });
      });
    }

    // 4. Guided Daily Journey Triggers
    if (this.journeyHeroStartBtn) {
      this.journeyHeroStartBtn.addEventListener('pointerdown', (e) => {
        e.preventDefault();
        this.startGuidedJourney();
      });
    }
    if (this.journeyQuickBtn) {
      this.journeyQuickBtn.addEventListener('pointerdown', (e) => {
        e.preventDefault();
        if (this.isChildLocked) return;
        this.startGuidedJourney();
      });
    }
    if (this.journeyNextFloatingBtn) {
      this.journeyNextFloatingBtn.addEventListener('pointerdown', (e) => {
        e.preventDefault();
        this.advanceGuidedJourney();
      });
    }

    // Voice Guidance On-Demand Button Trigger
    if (this.voiceHelpBtn) {
      this.voiceHelpBtn.addEventListener('pointerdown', (e) => {
        e.preventDefault();
        this.speakCurrentGameGuidance(true);
      });
    }

    // 5. Game Mode Tabs (Sidebar Items)
    this.tabs.forEach(tab => {
      tab.addEventListener('pointerdown', (e) => {
        e.preventDefault();
        if (this.isChildLocked) return;
        const gameKey = tab.dataset.game;
        if (gameKey && gameKey !== this.currentGameKey) {
          this.switchGame(gameKey);
        }
      });
    });

    // 6. Inactivity Guidance Timer Reset on any user touch/interaction
    window.addEventListener('pointerdown', () => this.resetInactivityGuidanceTimer(), { passive: true });
    window.addEventListener('keydown', () => this.resetInactivityGuidanceTimer(), { passive: true });

    // Once the child starts playing, the game's own spoken feedback may replace a recorded
    // guide. Capture phase, so this runs before the game's handler for the very same tap.
    const releaseVoicePriority = () => {
      if (window.toddlerAudio && window.toddlerAudio.releaseVoiceClipPriority) window.toddlerAudio.releaseVoiceClipPriority();
    };
    window.addEventListener('pointerdown', releaseVoicePriority, { capture: true, passive: true });
    window.addEventListener('keydown', releaseVoicePriority, { capture: true, passive: true });

    // 3. Language Toggle
    this.langToggleBtn.addEventListener('pointerdown', (e) => {
      e.preventDefault();
      const current = window.toddlerAudio.currentLanguage;
      const next = current === 'hi' ? 'en' : 'hi';
      window.toddlerAudio.setLanguage(next);
      this.updateLanguageUI();
      if (window.ToddlerPersistence) {
        window.ToddlerPersistence.set('language', next);
      }
      window.toddlerAudio.playTempleBell(880);

      window.toddlerAudio.speak({
        hi: "हिन्दी भाषा। राधे राधे!",
        en: "English language selected. Welcome!"
      });

      if (this.currentGame && typeof this.currentGame.onLanguageChange === 'function') {
        this.currentGame.onLanguageChange(next);
      } else if (this.currentGame && typeof this.currentGame.render === 'function') {
        this.currentGame.render();
      }
    });

    // 4. Bedtime Shanti Mode Toggle
    this.shantiModeBtn.addEventListener('pointerdown', (e) => {
      e.preventDefault();
      this.toggleShantiMode();
    });

    // 5. Mute Button
    this.muteBtn.addEventListener('pointerdown', (e) => {
      e.preventDefault();
      const isMuted = window.toddlerAudio.toggleMute();
      this.muteBtn.textContent = isMuted ? '🔇' : '🔊';
      this.muteBtn.title = isMuted ? 'Unmute Sound' : 'Mute Sound';
      if (window.ToddlerPersistence) {
        window.ToddlerPersistence.set('audio_muted', isMuted);
      }
      // Muting stops the ambience and the Shanti drone: keep the controls honest,
      // and bring the drone back when sound returns while Shanti mode is still on
      if (isMuted) {
        if (this.ambienceBtn) this.ambienceBtn.classList.remove('active');
      } else if (this.isShantiMode) {
        window.toddlerAudio.startTanpuraDrone();
      }
    });

    // 6. Fullscreen Toggle
    this.fullscreenBtn.addEventListener('pointerdown', (e) => {
      e.preventDefault();
      this.toggleFullscreen();
    });

    // 7. Child Lock Toggle
    this.childLockBtn.addEventListener('pointerdown', (e) => {
      e.preventDefault();
      this.toggleChildLock(true);
    });

    // Unlock floating handle (Hold 2 seconds or double tap)
    let holdTimeout = null;
    this.floatingUnlockHandle.addEventListener('pointerdown', (e) => {
      e.preventDefault();
      this.floatingUnlockHandle.classList.add('holding');
      holdTimeout = setTimeout(() => {
        this.toggleChildLock(false);
        this.floatingUnlockHandle.classList.remove('holding');
      }, 2000);
    });

    const cancelHold = () => {
      if (holdTimeout) {
        clearTimeout(holdTimeout);
        holdTimeout = null;
      }
      this.floatingUnlockHandle.classList.remove('holding');
    };
    this.floatingUnlockHandle.addEventListener('pointerup', cancelHold);
    this.floatingUnlockHandle.addEventListener('pointerleave', cancelHold);
    this.floatingUnlockHandle.addEventListener('pointercancel', cancelHold);

    // 8. Parent Gate Protected Buttons (Parent Guide & Timer)
    this.parentGuideBtn.addEventListener('pointerdown', (e) => {
      e.preventDefault();
      this.requestParentAccess(() => {
        this.parentModal.classList.remove('hidden');
      });
    });

    this.closeParentModal.addEventListener('pointerdown', (e) => {
      e.preventDefault();
      this.parentModal.classList.add('hidden');
    });

    this.timerBtn.addEventListener('pointerdown', (e) => {
      e.preventDefault();
      this.requestParentAccess(() => {
        this.timerModal.classList.remove('hidden');
      });
    });

    this.timerStatusPill.addEventListener('pointerdown', (e) => {
      e.preventDefault();
      this.requestParentAccess(() => {
        this.timerModal.classList.remove('hidden');
      });
    });

    this.closeTimerModal.addEventListener('pointerdown', (e) => {
      e.preventDefault();
      this.timerModal.classList.add('hidden');
    });

    // Screen Time Option buttons
    const timerOptions = this.timerModal.querySelectorAll('.timer-opt-btn');
    timerOptions.forEach(btn => {
      btn.addEventListener('pointerdown', (e) => {
        e.preventDefault();
        timerOptions.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const mins = parseInt(btn.dataset.minutes, 10);
        this.setScreenTimeLimit(mins);
        this.timerModal.classList.add('hidden');
      });
    });

    // Screen Time Complete Resume button
    this.resumeScreenBtn.addEventListener('pointerdown', (e) => {
      e.preventDefault();
      this.requestParentAccess(() => {
        this.screenTimeDoneModal.classList.add('hidden');
        if (this.isShantiMode) this.toggleShantiMode(false);
        // "Play More" grants another session of the same length rather than unlimited play
        if (this.timerMinutes > 0) this.setScreenTimeLimit(this.timerMinutes, { silent: true });
      });
    });

    // Parent Gate Modal controls
    this.closeGateModal.addEventListener('pointerdown', (e) => {
      e.preventDefault();
      this.parentGateModal.classList.add('hidden');
      this.gatePendingAction = null;
    });

    // Rewards & Sticker Album controls
    if (this.rewardsBtn) {
      this.rewardsBtn.addEventListener('pointerdown', (e) => {
        e.preventDefault();
        this.openRewardsModal();
      });
    }

    if (this.closeRewardsModal) {
      this.closeRewardsModal.addEventListener('pointerdown', (e) => {
        e.preventDefault();
        if (this.rewardsModal) this.rewardsModal.classList.add('hidden');
      });
    }

    // Vrindavan Nature Ambience toggle
    if (this.ambienceBtn) {
      this.ambienceBtn.addEventListener('pointerdown', (e) => {
        e.preventDefault();
        if (window.toddlerAudio && typeof window.toddlerAudio.toggleNatureAmbience === 'function') {
          const isOn = window.toddlerAudio.toggleNatureAmbience() && !!window.toddlerAudio.isNatureAmbiencePlaying;
          this.ambienceBtn.classList.toggle('active', isOn);
          window.toddlerAudio.speak(isOn
            ? { hi: 'वृन्दावन के मधुर प्राकृत स्वर शुरू!', en: 'Vrindavan nature ambience on!' }
            : { hi: 'प्राकृत स्वर बंद!', en: 'Nature ambience off!' });
        }
      });
    }

    // Interactive Bala Lila Storyteller controls
    if (this.storyBtn) {
      this.storyBtn.addEventListener('pointerdown', (e) => {
        e.preventDefault();
        this.openStoryModal();
      });
    }
    if (this.closeStoryModal) {
      this.closeStoryModal.addEventListener('pointerdown', (e) => {
        e.preventDefault();
        if (this.storyModal) this.storyModal.classList.add('hidden');
        if (window.toddlerAudio && window.toddlerAudio.stopSpeech) window.toddlerAudio.stopSpeech();
      });
    }
    if (this.storyPrevBtn) {
      this.storyPrevBtn.addEventListener('pointerdown', (e) => {
        e.preventDefault();
        this.storyIndex = (this.storyIndex + 2) % 3;
        this.renderStoryScene(true);
      });
    }
    if (this.storyNextBtn) {
      this.storyNextBtn.addEventListener('pointerdown', (e) => {
        e.preventDefault();
        this.storyIndex = (this.storyIndex + 1) % 3;
        this.renderStoryScene(true);
      });
    }
    if (this.storyListenBtn) {
      this.storyListenBtn.addEventListener('pointerdown', (e) => {
        e.preventDefault();
        this.speakCurrentStoryScene();
      });
    }
  }

  // GENTLE SCREEN TIME MANAGER
  setScreenTimeLimit(minutes, options) {
    const silent = !!(options && options.silent);
    if (this.timerInterval) {
      clearInterval(this.timerInterval);
      this.timerInterval = null;
    }

    this.timerMinutes = minutes;
    if (window.ToddlerPersistence) {
      window.ToddlerPersistence.set('screen_time_limit', minutes);
    }
    if (minutes <= 0) {
      this.timerDeadline = 0;
      this.timerStatusPill.classList.add('hidden');
      return;
    }

    this.timerDeadline = Date.now() + minutes * 60000;
    this.timerSecondsRemaining = minutes * 60;
    this.timerStatusPill.classList.remove('hidden');
    this.updateTimerDisplay();

    this.timerInterval = setInterval(() => this.tickScreenTime(), 1000);

    if (!silent) {
      window.toddlerAudio.speak({
        hi: `${minutes} मिनट का बाल समय निर्धारित।`,
        en: `${minutes} minutes screen time set.`
      });
    }
  }

  tickScreenTime() {
    if (!this.timerDeadline) return;
    this.timerSecondsRemaining = Math.max(0, Math.ceil((this.timerDeadline - Date.now()) / 1000));
    this.updateTimerDisplay();

    if (this.timerSecondsRemaining <= 0) {
      clearInterval(this.timerInterval);
      this.timerInterval = null;
      this.timerDeadline = 0;
      this.triggerScreenTimeFinished();
    }
  }

  updateTimerDisplay() {
    const mins = Math.floor(this.timerSecondsRemaining / 60);
    const secs = this.timerSecondsRemaining % 60;
    const str = `${mins}:${secs < 10 ? '0' : ''}${secs}`;
    if (this.timerCountdown) {
      this.timerCountdown.textContent = str;
    }
  }

  triggerScreenTimeFinished() {
    this.timerStatusPill.classList.add('hidden');

    // Enter Shanti Mode
    if (!this.isShantiMode) {
      this.toggleShantiMode(true);
    }

    // Play gentle lullaby
    window.toddlerAudio.playLullabyMelody();
    window.toddlerAudio.speak({
      hi: "शान्ति समय। अब विश्राम का समय, नन्हे कान्हा!",
      en: "Shanti time! Time to rest peacefully, little Kanha!"
    });

    // Show gentle bedtime screen
    setTimeout(() => {
      this.screenTimeDoneModal.classList.remove('hidden');
    }, 1200);
  }

  // PARENT GATE CHILD LOCK VERIFICATION
  // A multiplication question with six answers. A wrong answer locks the keypad
  // for a few seconds and asks a new question, so random toddler tapping cannot
  // work its way through.
  requestParentAccess(onSuccessCallback) {
    this.gatePendingAction = onSuccessCallback;
    this.renderParentGateQuestion();
    this.parentGateModal.classList.remove('hidden');
  }

  renderParentGateQuestion() {
    const lang = this.getLang();
    const n1 = Math.floor(Math.random() * 6) + 4; // 4..9
    const n2 = Math.floor(Math.random() * 6) + 4; // 4..9
    this.gateCorrectAnswer = n1 * n2;

    if (this.gateQuestionText) {
      this.gateQuestionText.textContent = lang === 'hi' ? 'आगे बढ़ने के लिए हल करें:' : 'To continue, please solve:';
    }
    this.gateMathQuestion.textContent = `${n1} × ${n2} = ?`;

    // Six options including the correct answer; decoys are near misses
    const options = [this.gateCorrectAnswer];
    const decoyPool = [n1 * (n2 + 1), n1 * (n2 - 1), (n1 + 1) * n2, (n1 - 1) * n2, n1 * n2 + 2, n1 * n2 - 2, n1 + n2, n1 * n2 + 10, n1 * n2 - 10];
    while (options.length < 6 && decoyPool.length > 0) {
      const pick = decoyPool.splice(Math.floor(Math.random() * decoyPool.length), 1)[0];
      if (pick > 0 && options.indexOf(pick) === -1) options.push(pick);
    }
    // Fisher-Yates shuffle
    for (let i = options.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const tmp = options[i]; options[i] = options[j]; options[j] = tmp;
    }

    this.gateKeypad.innerHTML = options.map(num => `
      <button class="gate-num-btn" data-val="${num}">${num}</button>
    `).join('');

    const btns = this.gateKeypad.querySelectorAll('.gate-num-btn');
    btns.forEach(btn => {
      btn.addEventListener('pointerdown', (e) => {
        e.preventDefault();
        if (Date.now() < this.gateLockedUntil) return;
        const selected = parseInt(btn.dataset.val, 10);
        if (selected === this.gateCorrectAnswer) {
          window.toddlerAudio.playTempleBell(1046.5);
          this.parentGateModal.classList.add('hidden');
          const action = this.gatePendingAction;
          this.gatePendingAction = null;
          if (typeof action === 'function') action();
        } else {
          this.lockParentGateAfterWrongAnswer(btn);
        }
      });
    });
  }

  lockParentGateAfterWrongAnswer(btn) {
    const lang = this.getLang();
    const cooldownMs = 4000;
    this.gateLockedUntil = Date.now() + cooldownMs;
    btn.classList.add('wrong');
    this.gateKeypad.classList.add('gate-cooldown');
    if (this.gateQuestionText) {
      this.gateQuestionText.textContent = lang === 'hi' ? 'गलत उत्तर। कृपया कुछ क्षण रुकें…' : 'Not quite. Please wait a moment…';
    }
    window.toddlerAudio.playDamru();

    if (this.gateCooldownTimer) clearTimeout(this.gateCooldownTimer);
    this.gateCooldownTimer = setTimeout(() => {
      this.gateCooldownTimer = null;
      this.gateKeypad.classList.remove('gate-cooldown');
      // Only re-ask if the gate is still open and waiting for an answer
      if (this.gatePendingAction && !this.parentGateModal.classList.contains('hidden')) {
        this.renderParentGateQuestion();
      }
    }, cooldownMs);
  }

  // CHILD LOCK (Toddler UI Lock)
  toggleChildLock(shouldLock) {
    this.isChildLocked = shouldLock !== undefined ? shouldLock : !this.isChildLocked;
    this.container.classList.toggle('child-locked', this.isChildLocked);
    this.floatingUnlockHandle.classList.toggle('hidden', !this.isChildLocked);

    window.toddlerAudio.playTempleBell(880);

    if (this.isChildLocked) {
      window.toddlerAudio.speak({
        hi: "बाल सुरक्षा लॉक सक्रिय।",
        en: "Toddler play lock enabled."
      });
    } else {
      window.toddlerAudio.speak({
        hi: "लॉक खुल गया।",
        en: "Unlocked."
      });
    }
  }

  toggleShantiMode(forceState) {
    this.isShantiMode = forceState !== undefined ? forceState : !this.isShantiMode;
    this.container.classList.toggle('shanti-mode', this.isShantiMode);
    this.shantiModeBtn.classList.toggle('active-glow', this.isShantiMode);

    if (this.isShantiMode) {
      window.toddlerAudio.startTanpuraDrone();
      window.toddlerAudio.speak({
        hi: "शान्ति मोड प्रारम्भ। शुभ रात्रि, नन्हे कान्हा!",
        en: "Bedtime Shanti mode on. Sweet dreams, little Kanha!"
      });
    } else {
      window.toddlerAudio.stopTanpuraDrone();
      window.toddlerAudio.playTempleBell(1046.5);
    }
  }

  updateLanguageUI() {
    const lang = this.getLang();
    const count = this.getGameCount();
    document.documentElement.lang = lang === 'hi' ? 'hi' : 'en';

    if (this.tabs) {
      this.tabs.forEach(tab => {
        const entry = GAME_CATALOG_BY_KEY[tab.dataset.game];
        if (!entry) return;
        const span = tab.querySelector('.tab-text');
        if (span) span.textContent = entry.name[lang] || entry.name.en;
        const subSpan = tab.querySelector('.tab-sub');
        if (subSpan) subSpan.textContent = entry.sub[lang] || entry.sub.en;
        const iconSpan = tab.querySelector('.tab-icon');
        if (iconSpan) iconSpan.textContent = entry.icon;
        tab.title = entry.name.en;
      });
    }

    if (this.langIndicator) {
      this.langIndicator.textContent = lang === 'hi' ? '🇮🇳 हिन्दी' : '🌐 English';
    }

    const setText = (id, text) => {
      const el = document.getElementById(id);
      if (el) el.textContent = text;
    };

    setText('toggle-library-label', lang === 'hi' ? `खेल (${count})` : `Games (${count})`);
    setText('sidebar-title-text', lang === 'hi' ? `लीला संगम (${count} खेल)` : `Play Library (${count} Games)`);
    setText('age-filter-all-label', lang === 'hi' ? '🌟 सभी' : '🌟 All');
    setText('free-play-label', lang === 'hi' ? `🎨 सभी ${count} खेल खोलें (Free Play)` : `🎨 Open Free Play (All ${count} Games)`);
    setText('journey-nav-label', lang === 'hi' ? 'दैनिक यात्रा' : 'Daily Journey');
    setText('journey-card-start-label', lang === 'hi' ? 'दैनिक यात्रा शुरू करें' : 'Play Guided Adventure');
    setText('journey-card-desc', lang === 'hi' ? 'दैनिक लीला: १. आरती ➔ २. मोंटेसरी ➔ ३. संगीत ➔ ४. ध्यान' : 'Curated 4-Step Routine: Pranam ➔ Montessori ➔ Music ➔ Shanti');

    if (this.sidebarToggleBtn) {
      this.sidebarToggleBtn.title = lang === 'hi' ? `सभी ${count} खेल खोलें` : `Open the library of all ${count} games`;
    }
    if (this.voiceHelpLabel) {
      this.voiceHelpLabel.textContent = lang === 'hi' ? 'निर्देश / Help' : 'How to Play';
    }
    if (this.voiceHelpBtn) {
      this.voiceHelpBtn.title = lang === 'hi' ? 'खेलने के निर्देश सुनें (Listen to Voice Guidance)' : 'Listen to Voice Guidance (How to Play)';
    }

    this.updateActiveGamePill();
    if (this.isJourneyMode) this.updateJourneyUI();
  }

  updateActiveGamePill() {
    const entry = GAME_CATALOG_BY_KEY[this.currentGameKey];
    if (!entry) return;
    const lang = this.getLang();
    if (this.activeGameIcon) this.activeGameIcon.textContent = entry.icon;
    if (this.activeGameName) this.activeGameName.textContent = entry.name[lang] || entry.name.en;
  }

  getGameFromHash() {
    const hash = (window.location.hash || '').replace('#', '').trim().toLowerCase();
    if (hash && this.games[hash]) {
      return hash;
    }
    return 'bubbles';
  }

  bindHashRouting() {
    window.addEventListener('hashchange', () => {
      const target = this.getGameFromHash();
      if (target && target !== this.currentGameKey) {
        this.switchGame(target);
      }
    });
  }

  startGame(firstGameKey) {
    window.toddlerAudio.ensureContext();
    window.toddlerAudio.playCelebration();
    this.startOverlay.classList.add('hidden');

    if (!firstGameKey) {
      setTimeout(() => {
        window.toddlerAudio.speak({
          hi: "जय श्री कृष्णा! बाल गोपाला के गुरुकुल में आपका स्वागत है! कोई भी बटन दबाएं!",
          en: "Jai Shri Krishna! Welcome to Bala Gopala's Gurukul! Press any key or tap to play!"
        });
      }, 500);
    }

    const targetGame = (firstGameKey && this.games[firstGameKey]) ? firstGameKey : this.getGameFromHash();
    this.switchGame(targetGame);

    // A limit chosen in an earlier session keeps applying until a parent changes it
    if (this.timerMinutes > 0 && !this.timerInterval) {
      this.setScreenTimeLimit(this.timerMinutes, { silent: true });
    }
  }

  // BABY MASH ANY-KEY LISTENER
  bindBabyMashKeyboard() {
    window.addEventListener('keydown', (e) => {
      const isFullscreen = !!(document.fullscreenElement || document.webkitFullscreenElement);

      // Prevent browser default behaviors that confuse toddlers
      if (['Space', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Tab', 'Backspace', 'Enter'].includes(e.code)) {
        e.preventDefault();
      }

      // In fullscreen, block navigation keys, F-keys and Ctrl/Alt/Meta shortcuts.
      // Shortcuts the browser keeps for itself (Ctrl+W, Alt+Tab, the Windows key)
      // only reach the page because of the keyboard lock in syncKeyboardLock().
      if (isFullscreen) {
        if (['Home', 'End', 'PageUp', 'PageDown', 'ContextMenu', 'BrowserHome', 'BrowserBack', 'BrowserForward', 'BrowserRefresh', 'BrowserSearch'].includes(e.code) ||
            /^F([1-9]|1[0-2])$/.test(e.code) ||
            e.ctrlKey || e.altKey || e.metaKey) {
          e.preventDefault();
        }
      }

      // A held-down key auto-repeats ~30 times a second; one press is one action
      if (e.repeat) return;

      if (!this.startOverlay.classList.contains('hidden')) {
        this.startGame();
        return;
      }

      if (e.key === 'Escape') {
        this.closeTopDismissibleModal();
        return;
      }

      // While a grown-up dialog is open, keys must not play the game behind it
      if (this.isAnyModalOpen()) return;

      // Game-switching shortcuts are a grown-up feature: off while the play lock or
      // fullscreen is on. Then a chord a toddler slaps (Ctrl, Alt, Win + letters)
      // is just another key and plays the game like any other.
      const shortcutsAllowed = !this.isChildLocked && !isFullscreen;
      if (shortcutsAllowed && (e.ctrlKey || e.altKey)) {
        if (e.key === '1') { this.switchGame('bubbles'); return; }
        if (e.key === '2') { this.switchGame('peekaboo'); return; }
        if (e.key === '3') { this.switchGame('xylophone'); return; }
        if (e.key === '4') { this.switchGame('aarti'); return; }
        if (e.key === '5') { this.switchGame('shapes'); return; }
        if (e.key === '6') { this.switchGame('sparkles'); return; }
        if (e.key === '7') { this.switchGame('shringar'); return; }
        if (e.key === '8') { this.switchGame('akshara'); return; }
        if (e.key === '9') { this.switchGame('prakriti'); return; }
        if (e.key === '0') { this.switchGame('dhyana'); return; }
        if (e.key === '-' || e.key.toLowerCase() === 'm') { this.switchGame('matki'); return; }
        if (e.key === '=' || e.key.toLowerCase() === 'b') { this.switchGame('bhuta'); return; }
        if (e.key === '[' || e.key.toLowerCase() === 'u') { this.switchGame('utsava'); return; }
        if (e.key === ']' || e.key.toLowerCase() === 'v') { this.switchGame('vadya'); return; }
      }

      // Skip rapid continuous key-mash presses (<260ms apart) so audio/speech never gets cancelled into silence
      const nowMs = Date.now();
      if (this._lastMashTime && (nowMs - this._lastMashTime) < 260) {
        return;
      }
      this._lastMashTime = nowMs;

      this.mashCount++;

      // Trigger the active game's action
      if (this.currentGame && typeof this.currentGame.handleAnyKey === 'function') {
        this.currentGame.handleAnyKey(e.key);
        this.showKeyboardRipple(e.key);
      }

      // Every 5th key mash, play a delightful surprise animal vocalization (except in Akshara, Dhyana, Xylophone, & Vadya so phonics, mindfulness, and sacred music stay uninterrupted)
      const musicAndCalmGames = ['akshara', 'dhyana', 'xylophone', 'vadya'];
      if (this.mashCount % 5 === 0 && musicAndCalmGames.indexOf(this.currentGameKey) === -1) {
        const surpriseSounds = [
          () => window.toddlerAudio.playCowMoo(),
          () => window.toddlerAudio.playCalfMoo(),
          () => window.toddlerAudio.playPeacockCall(),
          () => window.toddlerAudio.playKoelCall(),
          () => window.toddlerAudio.playElephantTrumpet(),
          () => window.toddlerAudio.playGoatBleat(),
          () => window.toddlerAudio.playHorseNeigh(),
          () => window.toddlerAudio.playSwanCall(),
          () => window.toddlerAudio.playShukaCall(),
          () => window.toddlerAudio.playBabyGiggle(),
          () => window.toddlerAudio.playGhungroo()
        ];
        const soundPick = surpriseSounds[Math.floor(Math.random() * surpriseSounds.length)];
        setTimeout(() => soundPick(), 200);
      }
    });
  }

  // Kanha's Magic Ghungroo Footstep Trails on Touch / Move
  bindKanhaGhungrooFootsteps() {
    const handlePointerAction = (e) => {
      // Discard toddler palm / wrist slaps
      if (ToddlerInputFilter.isPalmSlap(e)) return;

      // Don't trigger if tapping on navigation buttons or modals
      if (e.target.closest('button') || e.target.closest('.interactive-cow-bell') || e.target.closest('.overlay-modal:not(.hidden)')) {
        return;
      }

      const now = performance.now();
      if (now - this.lastFootstepTime > 200) {
        this.lastFootstepTime = now;
        this.footstepToggle = !this.footstepToggle;
        window.toddlerAudio.playGhungroo();
        this.spawnKanhaFootprint(e.clientX, e.clientY, this.footstepToggle ? 15 : -15);
      }
    };

    window.addEventListener('pointerdown', handlePointerAction, { passive: true });
    window.addEventListener('pointermove', (e) => {
      if (e.buttons > 0) handlePointerAction(e); // only while dragging or active touch
    }, { passive: true });
  }

  spawnKanhaFootprint(x, y, angleDeg) {
    const el = this.footprintPool ? this.footprintPool.acquire() : document.createElement('div');
    el.className = 'kanha-footprint-trail';
    el.style.setProperty('--angle', `${angleDeg}deg`);
    el.style.left = `${x}px`;
    el.style.top = `${y}px`;
    el.innerHTML = VedicAssets.goldenFootprint;
    document.body.appendChild(el);
    if (this.footprintPool) {
      this.footprintPool.releaseAfter(el, 1200);
    } else {
      setTimeout(() => el.remove(), 1200);
    }
  }

  showKeyboardRipple(keyName) {
    const badge = this.ripplePool ? this.ripplePool.acquire() : document.createElement('div');
    badge.className = 'key-mash-ripple';
    badge.textContent = keyName === ' ' ? '⭐' : keyName.toUpperCase();
    badge.style.left = `${Math.random() * 80 + 10}vw`;
    badge.style.top = `${Math.random() * 60 + 20}vh`;
    document.body.appendChild(badge);
    if (this.ripplePool) {
      this.ripplePool.releaseAfter(badge, 700);
    } else {
      setTimeout(() => badge.remove(), 700);
    }
  }

  bindSafetyGestures() {
    // Prevent accidental multi-finger browser zoom or pull-down reload
    document.addEventListener('gesturestart', (e) => e.preventDefault());
    document.addEventListener('gesturechange', (e) => e.preventDefault());
    document.addEventListener('gestureend', (e) => e.preventDefault());

    // Disable long-press context menu on images and SVGs
    window.addEventListener('contextmenu', (e) => e.preventDefault());
  }

  switchGame(key) {
    if (!this.games[key]) return;

    if (this.currentGame && typeof this.currentGame.stop === 'function') {
      this.currentGame.stop();
    }
    // Petals from the last game's celebration must not keep falling over this one
    if (typeof CelebrationPetalShower !== 'undefined') CelebrationPetalShower.cancelAll();

    // A recorded guide belongs to the game being left
    if (window.toddlerAudio && window.toddlerAudio.stopVoiceClip) window.toddlerAudio.stopVoiceClip();

    if (!this.isShantiMode && window.toddlerAudio) {
      window.toddlerAudio.stopTanpuraDrone(true);
    }

    this.currentGameKey = key;

    if (window.location.hash !== '#' + key) {
      try {
        if (window.history && window.history.replaceState) {
          window.history.replaceState(null, '', '#' + key);
        } else {
          window.location.hash = key;
        }
      } catch (e) {
        window.location.hash = key;
      }
    }

    this.tabs.forEach(t => {
      const isActive = (t.dataset.game === key);
      t.classList.toggle('active', isActive);
      if (isActive && typeof t.scrollIntoView === 'function') {
        try {
          t.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
        } catch (e) {}
      }
    });

    window.toddlerAudio.playTempleBell(880);

    // Every game gets its own fresh root element. A timer left over from the
    // previous game can then only touch its own detached root, never the stage
    // of the game that is now on screen.
    this.stage.innerHTML = '';
    const gameRoot = document.createElement('div');
    gameRoot.className = 'game-root';
    gameRoot.dataset.game = key;
    this.stage.appendChild(gameRoot);

    const GameClass = this.games[key];
    this.currentGame = new GameClass(gameRoot);
    this.currentGame.start();

    this.updateActiveGamePill();

    // Auto-close sidebar drawer on screens < 1024px for full immersion
    if (window.innerWidth < 1024) {
      this.closeSidebar();
    }

    // Reset inactivity guidance timer
    this.resetInactivityGuidanceTimer();

    setTimeout(() => {
      this.speakCurrentGameGuidance(false);
    }, 350);
  }

  // Sidebar Controls
  toggleSidebar(forceState) {
    if (!this.sidebar) return;
    const isCurrentlyOpen = this.sidebar.classList.contains('open');
    const newState = (forceState !== undefined) ? forceState : !isCurrentlyOpen;
    this.sidebar.classList.toggle('open', newState);
    if (this.sidebarBackdrop) {
      this.sidebarBackdrop.classList.toggle('hidden', !newState);
    }
    if (window.toddlerAudio) {
      window.toddlerAudio.playJhulaChime(newState ? 880 : 660);
    }
  }

  closeSidebar() {
    this.toggleSidebar(false);
  }

  // Age & Stage Filter
  filterGamesByAge(ageFilter) {
    this.currentAgeFilter = ageFilter || 'all';
    if (this.ageFilterPills) {
      this.ageFilterPills.forEach(pill => {
        pill.classList.toggle('active', pill.dataset.filter === this.currentAgeFilter);
      });
    }

    // Filter tab buttons in sidebar
    if (this.tabs) {
      this.tabs.forEach(tab => {
        const tabAge = tab.dataset.age;
        const matches = (this.currentAgeFilter === 'all' || tabAge === this.currentAgeFilter);
        tab.classList.toggle('filtered-out', !matches);
      });
    }

    // A category header stays visible while at least one of its games is listed
    const list = document.getElementById('sidebar-game-list');
    if (list) {
      let header = null;
      let visibleInCategory = 0;
      const flush = () => {
        if (header) header.classList.toggle('filtered-out', visibleInCategory === 0);
      };
      Array.prototype.forEach.call(list.children, (child) => {
        if (child.classList.contains('sidebar-category-header')) {
          flush();
          header = child;
          visibleInCategory = 0;
        } else if (child.classList.contains('tab-btn') && !child.classList.contains('filtered-out')) {
          visibleInCategory++;
        }
      });
      flush();
    }

    if (window.toddlerAudio) {
      window.toddlerAudio.playTempleBell(987.77);
    }
  }

  // Guided Daily Journey (Curated 4-Step Routine: Pranam ➔ Montessori ➔ Music ➔ Shanti)
  startGuidedJourney() {
    this.isJourneyMode = true;
    this.journeyStepIndex = 0;
    this.closeSidebar();
    const firstGame = this.journeySteps[0]; // 'aarti'
    if (this.startOverlay && !this.startOverlay.classList.contains('hidden')) {
      // Opening straight into the journey: the first step is the game to load
      this.startGame(firstGame);
    } else {
      this.switchGame(firstGame);
    }
    this.updateJourneyUI();

    const lang = (window.toddlerAudio && window.toddlerAudio.currentLanguage) ? window.toddlerAudio.currentLanguage : 'hi';
    const msg = {
      hi: "दैनिक लीला यात्रा प्रारम्भ! पहला चरण: संध्या आरती!",
      en: "Daily Journey started! Step 1: Sandhya Aarti devotion!"
    };
    if (window.toddlerAudio) {
      window.toddlerAudio.speak(msg);
      window.toddlerAudio.playJhulaChime(1046.5);
    }
  }

  advanceGuidedJourney() {
    if (!this.isJourneyMode) return;
    this.journeyStepIndex++;
    if (this.journeyStepIndex < this.journeySteps.length) {
      const nextGame = this.journeySteps[this.journeyStepIndex];
      this.switchGame(nextGame);
      this.updateJourneyUI();
      if (window.toddlerAudio) {
        window.toddlerAudio.playJhulaChime(1174.66);
      }
    } else {
      // Completed all 4 steps of the Journey!
      this.celebrateJourneyCompletion();
    }
  }

  updateJourneyUI() {
    if (this.journeyStepBadge) {
      this.journeyStepBadge.textContent = `${this.journeyStepIndex + 1} / ${this.journeySteps.length}`;
    }
    if (this.journeyNextFloatingBtn) {
      this.journeyNextFloatingBtn.classList.remove('hidden');
      const lang = (window.toddlerAudio && window.toddlerAudio.currentLanguage) ? window.toddlerAudio.currentLanguage : 'hi';
      const label = document.getElementById('journey-floating-label');
      if (label) {
        const isLast = (this.journeyStepIndex === this.journeySteps.length - 1);
        label.textContent = isLast ? (lang === 'hi' ? 'यात्रा पूर्ण करें ✨ (Finish)' : 'Complete Journey ✨') : (lang === 'hi' ? 'अगला खेल ➜ (Next Step)' : 'Next Step ➜');
      }
    }
  }

  celebrateJourneyCompletion() {
    this.isJourneyMode = false;
    if (this.journeyNextFloatingBtn) {
      this.journeyNextFloatingBtn.classList.add('hidden');
    }
    if (this.journeyStepBadge) {
      this.journeyStepBadge.textContent = `${this.journeySteps.length} / ${this.journeySteps.length} ✨`;
    }

    // Shower of flower petals
    if (typeof CelebrationPetalShower !== 'undefined') {
      CelebrationPetalShower.shower();
    }

    if (window.toddlerAudio) {
      window.toddlerAudio.playBansuri(523.25, 0.5);
      setTimeout(() => window.toddlerAudio.playBansuri(659.25, 0.6), 250);
      setTimeout(() => window.toddlerAudio.playBansuri(783.99, 0.8), 500);

      window.toddlerAudio.speak({
        hi: "अद्भुत! दैनिक लीला यात्रा पूर्ण हुई! जय श्री कृष्णा!",
        en: "Wonderful! You completed the sacred daily journey! Jai Shri Krishna!"
      });
    }
  }

  // Inactivity Guidance Helper ("Kanha's Guiding Star")
  resetInactivityGuidanceTimer() {
    if (this.guidanceNudge) {
      this.guidanceNudge.classList.add('hidden');
    }
    if (this.inactivityTimer) {
      clearTimeout(this.inactivityTimer);
      this.inactivityTimer = null;
    }

    // Trigger after 8 seconds of inactivity
    this.inactivityTimer = setTimeout(() => {
      this.showGuidanceNudge();
    }, 8000);
  }

  showGuidanceNudge() {
    if (this.isChildLocked || (this.startOverlay && !this.startOverlay.classList.contains('hidden'))) return;
    if (this.guidanceNudge) {
      this.guidanceNudge.classList.remove('hidden');
      const lang = this.getLang();
      const entry = GAME_CATALOG_BY_KEY[this.currentGameKey];
      const prompt = (entry && entry.hint) ? entry.hint : { hi: "यहाँ छुओ! खेलो कान्हा के संग!", en: "Tap here to play with Kanha!" };
      if (this.nudgeText) {
        this.nudgeText.textContent = prompt[lang] || prompt.en;
      }
      if (window.toddlerAudio) {
        window.toddlerAudio.playJhulaChime(880);
      }
    }
  }

  // Comprehensive Verbal Gameplay Guidance & Phonic Instructions (Bilingual Hindi/English)
  initGameGuidance() {
    this.gameGuidance = {
      bubbles: {
        hi: "माखन मटकी खेल! तैरती हुई मटकियों को छूकर फोड़ो और मीठा माखन निकालो! नीचे रखी मथानी को घुमाकर ताजा माखन बनाओ!",
        en: "Makhan Pop game! Tap the floating butter pots to pop them and collect sweet butter! Spin the churning rod at the bottom to churn fresh butter!"
      },
      peekaboo: {
        hi: "गऊ सेवा धाम! गऊ मैया और नन्हे बछड़े से मिलो! उन्हें मीठी हरी घास खिलाओ, यमुना जल से नहलाओ, और घंटी बजाओ!",
        en: "Gau-Seva Sanctuary! Meet holy Gau Mata and her sweet baby calf! Feed them fresh green grass, give a holy Yamuna bath, and ring her golden bell!"
      },
      xylophone: {
        hi: "बांसुरी और जल तरंग! रंग-बिरंगी पट्टियों को छूकर कान्हा की बांसुरी बजाओ, या नीचे रखे जल-कटोरों को छूकर जल-तरंग संगीत सुनो!",
        en: "Bansuri & Jal Tarang! Tap the colorful keys to play sweet Krishna melodies, or tap the water bowls below to hear calming ripples!"
      },
      aarti: {
        hi: "संध्या आरती! आरती की थाली को उंगली से गोल-गोल घुमाकर कान्हा की आरती उतारो! ऊपर लटकी घंटी और शंख बजाओ, और फूल बरसाओ!",
        en: "Sandhya Aarti! Move the golden aarti thali in gentle circles for Little Krishna! Ring the temple bell, sound the sacred conch, and shower petals!"
      },
      shapes: {
        hi: "पुष्पार्चना! कमल, गेंदा, और तुलसी के फूलों को उनके सही आकार में मिलाकर कान्हा के चरणों में सजाओ!",
        en: "Pushparchana! Drag or tap the holy flowers—lotus, marigold, and tulsi—to match their shapes and offer them at Kanha's lotus feet!"
      },
      sparkles: {
        hi: "दिव्य रंगोली! अपनी उंगली से स्क्रीन पर चमकीली रेखाएं खींचो और रोशनी से भरी सुंदर रंगोली सजाओ! दीपकों को छूकर रंग बदलो!",
        en: "Divya Rangoli! Draw glowing lines with your finger across the screen to create sparkling light art! Tap the diyas to change your colors!"
      },
      shringar: {
        hi: "कान्हा श्रृंगार! नीचे दी गई थाली से मोर पंख, चन्दन तिलक, माला और बांसुरी छूकर नन्हे कान्हा को सजाओ! कान्हा को गुदगुदी भी कर सकते हो!",
        en: "Kanha Shringar! Tap the items below to adorn little Krishna with the peacock feather, cool sandalwood tilak, flower garland, and divine flute! Tap Kanha to tickle Him!"
      },
      akshara: {
        hi: "दिव्य अक्षर और गिनती! किसी भी अक्षर या संख्या को छुओ या कीबोर्ड दबाओ! सुनो कान्हा कैसे बोलते हैं अ आ इ ई और १ से १० तक गिनती!",
        en: "Sacred Letters & Counting! Tap any letter or number, or press any key! Hear how each letter sounds and count from 1 to 10!"
      },
      prakriti: {
        hi: "प्रकृति सेवा! सुनहरी झारी से तुलसी मैया को जल दो, और ऊपर से गिरते हुए फूलों को सही रंग की टोकरियों में चुनो!",
        en: "Prakriti Care! Water holy Tulsi with the golden sprinkler, and sort falling flowers into the matching color baskets!"
      },
      dhyana: {
        hi: "ध्यान और प्राणायाम! खिलते हुए कमल के साथ शांत मन से धीरे-धीरे गहरी श्वास अंदर लो, और धीरे-धीरे बाहर छोड़ो! शांति महसूस करो!",
        en: "Mindfulness and Breathing! Inhale gently as the holy lotus blooms, and exhale slowly as it closes! Feel inner peace and joy!"
      },
      matki: {
        hi: "मटकी शिखर! सबसे बड़े मटके को पहले नीचे रखो, फिर उससे छोटे मटकों को ऊपर रखकर संतुलन बनाओ और कान्हा का शिखर पूरा करो!",
        en: "Matki Tower! Start with the largest pot at the bottom, then stack each smaller pot on top to balance the tower and reveal sweet Kanha!"
      },
      bhuta: {
        hi: "पंच महाभूत! पृथ्वी, जल, अग्नि, वायु और आकाश के पावन तत्वों को छुओ और सुनो प्रकृति कैसे जीवन को संतुलित रखती है!",
        en: "The Five Elements! Tap Earth, Water, Fire, Air, and Space to explore nature's five sacred building blocks in perfect balance!"
      },
      utsava: {
        hi: "दिव्य उत्सव! कान्हा के झूले को प्यार से झुलाएं, होली के फूलों की फुहार उड़ाएं, और दीपावली के पवित्र दीपकों को प्रज्वलित करें!",
        en: "Festivals of India! Gently rock baby Krishna on His golden swing, celebrate with fragrant flower Holi, and light up Diwali lamps!"
      },
      vadya: {
        hi: "दिव्य वाद्य संगीत! वीणा, मृदंग, बांसुरी और मंजीरा को छूकर भारतीय शास्त्रीय संगीत और भक्ति ताल का आनंद लो!",
        en: "Sacred Instruments! Tap to play the sweet Veena strings, Mridangam beats, holy Bansuri, and rhythmic Manjira cymbals!"
      },
      pattern: {
        hi: "माला क्रम खेल! मोंटेसरी तर्क से मोतियों और फूलों का क्रम समझो, और अगला सही मोती चुनकर माला पूरी करो!",
        en: "Pattern Mala! Notice the Montessori bead and flower sequence, and tap the next matching bead to complete the garland!"
      },
      dinacharya: {
        hi: "कान्हा की दिनचर्या! सुबह उठने से लेकर रात को सोने तक की अच्छी आदतें क्रम से चुनो!",
        en: "Daily Routine! Follow healthy Montessori practical life habits in order from morning namaste to peaceful bedtime!"
      },
      habitat: {
        hi: "प्रकृति आवास! पता लगाओ कि गऊ माता, हंस, मयूर और कमल कहाँ रहते हैं—यमुना जल, कदम्ब वन या गऊ-शाला!",
        en: "Habitat Inquiry! Discover where each Vrindavan friend lives—Yamuna water, forest trees, or the green meadow!"
      },
      yoga: {
        hi: "बाल योग! कान्हा के साथ वृक्षासन, मयूरासन और पद्मासन जैसे आसान योग करके शरीर को स्वस्थ और मन को शान्त बनाओ!",
        en: "Bala Yoga! Follow Kanha through four gentle animal and nature poses, holding each for three calm breaths!"
      },
      ritu: {
        hi: "ऋतु चक्र! वसन्त, ग्रीष्म, वर्षा, शरद, हेमन्त और शिशिर—भारत की ६ पावन ऋतुओं और उनके संगीत को सुनो!",
        en: "Ritu-Chakra! Explore all 6 Vedic seasons—Spring, Summer, Monsoon, Autumn, Harvest, and Winter—with nature sounds!"
      },
      kolam: {
        hi: "दिव्य कोलम! किसी भी बिन्दु को छूकर चारों दिशाओं में समान और सुन्दर मन्दिर रंगोली बनाओ!",
        en: "Divya Kolam! Tap any dot to create magical 4-way symmetrical temple rangoli with glowing petals!"
      },
      sanskara: {
        hi: "दिव्य संस्कार! प्यासी चिड़िया को जल पिलाना, गऊ माता की सेवा और मित्रों के साथ भोजन बाँटना सीखो!",
        en: "Divya Sanskara! Choose loving, kind actions like giving water to a bird, serving Gau-Mata, and sharing with friends!"
      },
      mandir: {
        hi: "मन्दिर शिल्प! चौकोर आधार, स्तम्भ, त्रिकोण शिखर, गोलाकार कलश और ध्वजा क्रम से जोड़कर अपना पावन मन्दिर बनाओ!",
        en: "Mandir Builder! Stack the square base, pillars, triangle dome, golden sphere Kalash, and flag in order!"
      },
      ginti: {
        hi: "फल गिनती! कान्हा की थाली के हर फल को छूकर गिनो—एक, दो, तीन—फिर नीचे से सही अंक चुनो!",
        en: "Phal Ginti! Tap each fruit on Kanha's plate to count it—one, two, three—then pick the right number below!"
      },
      chhaya: {
        hi: "छाया खेल! काली छाया का आकार ध्यान से देखो और बताओ यह किस मित्र की छाया है!",
        en: "Chhaya Khel! Look closely at the dark shadow and pick the friend it belongs to!"
      },
      smriti: {
        hi: "स्मृति जोड़ी! दो पत्ते पलटो। याद रखो कौन कहाँ छिपा है और एक जैसे दो पत्तों की जोड़ी ढूँढो!",
        en: "Smriti Jodi! Turn over two cards. Remember where each one hides and find the two that match!"
      }
    };
  }

  // On-Demand & Interactive Voice Help Speaker.
  // A grown-up's own recording for this game and language is used when there is
  // one; otherwise the device's synthesized voice reads the guidance.
  speakCurrentGameGuidance(isManualTap) {
    if (!this.gameGuidance) {
      this.initGameGuidance();
    }
    const gameKey = this.currentGameKey;
    const guidance = this.gameGuidance[gameKey];
    if (!guidance || !window.toddlerAudio) return;

    // A quiz game's current question ("Whose shadow is this?") follows the
    // guidance in the same breath. Spoken separately, the two would cut each
    // other off, since each new line cancels the one before.
    const game = this.currentGame;
    const prompt = (game && typeof game.openingPrompt === 'function') ? game.openingPrompt() : null;
    const joinPrompt = (base) => {
      if (!prompt) return base;
      if (typeof prompt === 'string') return { hi: base.hi + ' ' + prompt, en: base.en + ' ' + prompt };
      return { hi: base.hi + ' ' + (prompt.hi || prompt.en), en: base.en + ' ' + (prompt.en || prompt.hi) };
    };
    const phrase = joinPrompt(guidance);

    if (this.voiceHelpBtn) {
      this.voiceHelpBtn.classList.add('is-speaking');
    }
    if (this.voiceHelpIcon) {
      this.voiceHelpIcon.textContent = '📢';
    }

    if (isManualTap) {
      if (typeof window.toddlerAudio.playJhulaChime === 'function') {
        window.toddlerAudio.playJhulaChime(1046.5);
      } else {
        window.toddlerAudio.playTempleBell(1046.5);
      }
    }

    const finished = () => {
      if (this.voiceHelpBtn) {
        this.voiceHelpBtn.classList.remove('is-speaking');
      }
      if (this.voiceHelpIcon) {
        this.voiceHelpIcon.textContent = '🗣️';
      }
    };
    const useSynthVoice = () => window.toddlerAudio.speak(phrase, finished);

    const clipKey = VoiceoverStore.keyFor(gameKey, this.getLang());
    if (!this.hasVoiceClip(clipKey) || typeof window.toddlerAudio.playVoiceClip !== 'function') {
      useSynthVoice();
      return;
    }
    this.loadVoiceClip(clipKey).then((buffer) => {
      // The child may have moved to another game while the recording was being read
      if (this.currentGameKey !== gameKey) { finished(); return; }
      if (!buffer) { useSynthVoice(); return; }
      const seqBefore = window.toddlerAudio._speechSeq;
      window.toddlerAudio.playVoiceClip(buffer, (played) => {
        if (!played) { useSynthVoice(); return; }
        finished();
        // The recording covers only the guidance: ask the question after it, unless
        // the game has already spoken something else or the child has moved on
        if (!prompt) return;
        setTimeout(() => {
          if (this.currentGameKey === gameKey && window.toddlerAudio._speechSeq === seqBefore) {
            window.toddlerAudio.speak(prompt);
          }
        }, 0);
      }, { protect: !isManualTap });
    });
  }

  // ------------------------------------------------------------------------
  // GROWN-UP VOICE GUIDANCE (record once, then every game speaks in your voice)
  // ------------------------------------------------------------------------
  // A grown-up's own recording wins; otherwise the shipped voice pack; otherwise none.
  hasVoiceClip(clipKey) {
    return !!(this.voiceClips[clipKey] || this.voicePack[clipKey]);
  }

  loadVoiceClip(clipKey) {
    if (this.voiceBuffers[clipKey]) return Promise.resolve(this.voiceBuffers[clipKey]);
    if (!this.voiceClips[clipKey]) return this.loadPackClip(clipKey);
    return VoiceoverStore.get(clipKey).then((buffer) => {
      if (buffer) this.voiceBuffers[clipKey] = buffer;
      return buffer || this.loadPackClip(clipKey);
    }).catch(() => this.loadPackClip(clipKey));
  }

  loadPackClip(clipKey) {
    const url = this.voicePack[clipKey];
    if (!url || typeof fetch !== 'function') return Promise.resolve(null);
    return fetch(url).then((response) => {
      if (!response.ok) return null;
      return response.arrayBuffer();
    }).then((buffer) => {
      if (!buffer || !buffer.byteLength) return null;
      // Not kept in voiceBuffers: the service worker cache already holds the file,
      // and a grown-up's later recording for this key must not be shadowed by it.
      return buffer;
    }).catch(() => null);
  }

  // Reads voice/manifest.json. An empty or missing pack simply leaves every
  // game on the grown-up's recording or the synthesized voice.
  loadVoicePack() {
    if (typeof fetch !== 'function') return;
    fetch(VOICE_PACK_DIR + 'manifest.json').then((response) => {
      return response.ok ? response.json() : null;
    }).then((manifest) => {
      const clips = manifest && manifest.clips;
      if (!clips || typeof clips !== 'object') return;
      const known = {};
      GAME_CATALOG.forEach((entry) => { known[entry.key] = true; });
      const urls = [];
      Object.keys(clips).forEach((clipKey) => {
        const parts = clipKey.split(':');
        const file = clips[clipKey];
        if (parts.length !== 2 || !known[parts[0]] || (parts[1] !== 'hi' && parts[1] !== 'en')) return;
        if (typeof file !== 'string' || !VOICE_PACK_FILE.test(file)) return;
        this.voicePack[clipKey] = VOICE_PACK_DIR + file;
        urls.push(this.voicePack[clipKey]);
      });
      if (this.voiceModal && !this.voiceModal.classList.contains('hidden')) this.renderVoiceModal();
      // Fetch each clip once, quietly, so the service worker has it for offline play
      const warmNext = () => {
        const url = urls.shift();
        if (!url) return;
        fetch(url).then(warmNext, warmNext);
      };
      if (urls.length) setTimeout(warmNext, 4000);
    }).catch(() => { /* no voice pack: nothing to do */ });
  }

  bindVoiceGuidance() {
    this.voiceModal = document.getElementById('voice-modal');
    this.voiceGameList = document.getElementById('voice-game-list');
    this.voiceStatusLine = document.getElementById('voice-status-line');
    const openBtn = document.getElementById('open-voice-modal-btn');
    const closeBtn = document.getElementById('close-voice-modal');
    const langRow = document.getElementById('voice-lang-row');

    // Which recordings already exist on this device
    VoiceoverStore.keys().then((keys) => {
      (keys || []).forEach((key) => { this.voiceClips[key] = true; });
    }).catch(() => { /* private mode or no IndexedDB: the synthesized voice is used */ });
    this.loadVoicePack();

    if (!this.voiceModal || !this.voiceGameList) return;

    if (openBtn) {
      // The button lives inside the Parent Guide, which is already behind the grown-up gate
      openBtn.addEventListener('pointerdown', (e) => {
        e.preventDefault();
        this.parentModal.classList.add('hidden');
        this.openVoiceModal();
      });
    }
    if (closeBtn) {
      closeBtn.addEventListener('pointerdown', (e) => {
        e.preventDefault();
        this.closeModal(this.voiceModal);
      });
    }
    if (langRow) {
      langRow.addEventListener('pointerdown', (e) => {
        const btn = e.target.closest('.voice-lang-btn');
        if (!btn) return;
        e.preventDefault();
        if (this.voiceRecording) return;
        this.voiceLang = btn.dataset.lang === 'en' ? 'en' : 'hi';
        this.renderVoiceModal();
      });
    }

    this.voiceGameList.addEventListener('pointerdown', (e) => {
      const btn = e.target.closest('.voice-act-btn');
      if (!btn || btn.disabled) return;
      e.preventDefault();
      const gameKey = btn.dataset.game;
      if (btn.dataset.act === 'record') this.toggleVoiceRecording(gameKey);
      else if (btn.dataset.act === 'play') this.playVoiceRecording(gameKey);
      else if (btn.dataset.act === 'delete') this.deleteVoiceRecording(gameKey);
    });
  }

  openVoiceModal() {
    if (!this.voiceModal) return;
    this.voiceLang = this.getLang();
    if (window.toddlerAudio) window.toddlerAudio.stopSpeech();
    this.setVoiceStatus('');
    this.renderVoiceModal();
    this.voiceModal.classList.remove('hidden');
  }

  // Leaving the dialog ends any recording in progress and lets go of the microphone
  closeVoiceSession() {
    if (this.voiceRecording) this.finishVoiceRecording(false);
    if (this.voiceStream) {
      try { this.voiceStream.getTracks().forEach((track) => track.stop()); } catch (e) {}
      this.voiceStream = null;
    }
    if (window.toddlerAudio && window.toddlerAudio.stopVoiceClip) window.toddlerAudio.stopVoiceClip();
  }

  setVoiceStatus(text, isError) {
    if (!this.voiceStatusLine) return;
    this.voiceStatusLine.textContent = text || '';
    this.voiceStatusLine.classList.toggle('is-error', !!isError);
  }

  voiceText(key) {
    const ui = this.getLang();
    const texts = {
      title: { hi: 'अपनी आवाज़ में निर्देश', en: 'Your Voice Guidance' },
      desc: {
        hi: 'हर खेल के निर्देश अपनी आवाज़ में रिकॉर्ड करें। 🎙️ दबाकर नीचे लिखी पंक्ति (या अपने शब्द) बोलें, फिर ⏹ दबाएं। रिकॉर्डिंग केवल इसी डिवाइस पर रहती है।',
        en: 'Record each game\'s guidance in your own voice. Press 🎙️, read the line shown (or say it your own way), then press ⏹. Recordings stay on this device only.'
      },
      record: { hi: 'रिकॉर्ड', en: 'Record' },
      rerecord: { hi: 'फिर से', en: 'Re-record' },
      stop: { hi: 'रोकें', en: 'Stop' },
      play: { hi: 'सुनें', en: 'Play' },
      remove: { hi: 'हटाएं', en: 'Delete' },
      yours: { hi: '✅ आपकी आवाज़', en: '✅ Your voice' },
      synth: { hi: '🤖 मशीन की आवाज़', en: '🤖 Device voice' },
      pack: { hi: '🎧 रिकॉर्ड की हुई आवाज़', en: '🎧 Included voice' },
      saved: { hi: 'रिकॉर्डिंग सुरक्षित हुई!', en: 'Recording saved!' },
      removed: { hi: 'रिकॉर्डिंग हटाई गई।', en: 'Recording deleted.' },
      recording: { hi: 'रिकॉर्डिंग चल रही है… बोलिए!', en: 'Recording… speak now!' },
      tooShort: { hi: 'कुछ सुनाई नहीं दिया। कृपया फिर से रिकॉर्ड करें।', en: 'Nothing was captured. Please record again.' },
      noMic: { hi: 'इस ब्राउज़र में माइक्रोफ़ोन उपलब्ध नहीं है। रिकॉर्डिंग के लिए HTTPS या localhost पर खोलें।', en: 'The microphone is not available here. Recording needs HTTPS or localhost.' },
      denied: { hi: 'माइक्रोफ़ोन की अनुमति नहीं मिली। ब्राउज़र सेटिंग में अनुमति दें।', en: 'Microphone permission was not given. Please allow it in the browser settings.' },
      saveFailed: { hi: 'रिकॉर्डिंग सुरक्षित नहीं हो सकी।', en: 'The recording could not be saved.' },
      muted: { hi: 'आवाज़ बंद है। सुनने के लिए 🔊 चालू करें।', en: 'Sound is muted. Unmute 🔊 to listen.' },
      playFailed: { hi: 'यह रिकॉर्डिंग चल नहीं सकी। कृपया फिर से रिकॉर्ड करें।', en: 'This recording could not be played. Please record it again.' }
    };
    const entry = texts[key];
    return entry ? (entry[ui] || entry.en) : '';
  }

  renderVoiceModal() {
    if (!this.voiceGameList) return;
    if (!this.gameGuidance) this.initGameGuidance();
    const ui = this.getLang();
    const recLang = this.voiceLang;
    const setText = (id, text) => { const el = document.getElementById(id); if (el) el.textContent = text; };
    setText('voice-modal-title', this.voiceText('title'));
    setText('voice-modal-desc', this.voiceText('desc'));
    document.querySelectorAll('#voice-lang-row .voice-lang-btn').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.lang === recLang);
    });

    const recordingGame = this.voiceRecording ? this.voiceRecording.gameKey : null;
    this.voiceGameList.innerHTML = GAME_CATALOG.map((entry) => {
      const rowKey = VoiceoverStore.keyFor(entry.key, recLang);
      const has = !!this.voiceClips[rowKey];
      const hasPack = !has && !!this.voicePack[rowKey];
      const isRec = recordingGame === entry.key;
      const busyElsewhere = !!recordingGame && !isRec;
      const script = this.gameGuidance[entry.key] ? (this.gameGuidance[entry.key][recLang] || this.gameGuidance[entry.key].en) : '';
      return `
        <div class="voice-row ${(has || hasPack) ? 'has-clip' : ''} ${isRec ? 'is-recording' : ''}" data-game="${entry.key}">
          <div class="voice-row-head">
            <span class="voice-row-icon">${entry.icon}</span>
            <span class="voice-row-name">${entry.name[ui] || entry.name.en}</span>
            <span class="voice-row-chip">${has ? this.voiceText('yours') : this.voiceText(hasPack ? 'pack' : 'synth')}</span>
          </div>
          <p class="voice-row-script" lang="${recLang}">${script}</p>
          <div class="voice-row-actions">
            <button class="voice-act-btn voice-rec-btn" data-act="record" data-game="${entry.key}" ${busyElsewhere ? 'disabled' : ''}>
              ${isRec ? '⏹ ' + this.voiceText('stop') + ' <span class="voice-rec-time">0:00</span>' : '🎙️ ' + (has ? this.voiceText('rerecord') : this.voiceText('record'))}
            </button>
            <button class="voice-act-btn" data-act="play" data-game="${entry.key}" ${((!has && !hasPack) || recordingGame) ? 'disabled' : ''}>▶ ${this.voiceText('play')}</button>
            <button class="voice-act-btn voice-del-btn" data-act="delete" data-game="${entry.key}" ${(!has || recordingGame) ? 'disabled' : ''}>🗑 ${this.voiceText('remove')}</button>
          </div>
        </div>
      `;
    }).join('');
  }

  toggleVoiceRecording(gameKey) {
    if (this.voiceRecording) {
      if (this.voiceRecording.gameKey === gameKey) this.finishVoiceRecording(true);
      return;
    }
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia || typeof window.MediaRecorder === 'undefined') {
      this.setVoiceStatus(this.voiceText('noMic'), true);
      return;
    }
    // Nothing of ours should be audible in the recording
    if (window.toddlerAudio) {
      window.toddlerAudio.stopSpeech();
      window.toddlerAudio.stopAarti();
    }
    const ready = this.voiceStream ? Promise.resolve(this.voiceStream) : navigator.mediaDevices.getUserMedia({ audio: true });
    ready.then((stream) => {
      this.voiceStream = stream;
      // The dialog may have been closed while the permission prompt was open
      if (!this.voiceModal || this.voiceModal.classList.contains('hidden')) { this.closeVoiceSession(); return; }
      if (this.voiceRecording) return;
      const recorder = new MediaRecorder(stream);
      const session = { gameKey: gameKey, lang: this.voiceLang, recorder: recorder, chunks: [], startedAt: Date.now(), keep: true, ticker: null, limit: null };
      recorder.ondataavailable = (ev) => { if (ev.data && ev.data.size > 0) session.chunks.push(ev.data); };
      recorder.onstop = () => this.saveVoiceRecording(session);
      this.voiceRecording = session;
      recorder.start();
      this.setVoiceStatus(this.voiceText('recording'));
      this.renderVoiceModal();
      session.ticker = setInterval(() => {
        const secs = Math.floor((Date.now() - session.startedAt) / 1000);
        const el = this.voiceGameList.querySelector('.voice-rec-time');
        if (el) el.textContent = '0:' + (secs < 10 ? '0' : '') + secs;
      }, 250);
      session.limit = setTimeout(() => this.finishVoiceRecording(true), VOICE_MAX_SECONDS * 1000);
    }).catch((err) => {
      const denied = err && (err.name === 'NotAllowedError' || err.name === 'SecurityError' || err.name === 'PermissionDeniedError');
      this.setVoiceStatus(this.voiceText(denied ? 'denied' : 'noMic'), true);
    });
  }

  finishVoiceRecording(keep) {
    const session = this.voiceRecording;
    if (!session) return;
    this.voiceRecording = null;
    session.keep = !!keep;
    clearInterval(session.ticker);
    clearTimeout(session.limit);
    try {
      if (session.recorder.state !== 'inactive') session.recorder.stop();
    } catch (e) {}
    if (!keep) this.setVoiceStatus('');
    this.renderVoiceModal();
  }

  saveVoiceRecording(session) {
    if (!session.keep) return;
    const blob = new Blob(session.chunks, { type: session.recorder.mimeType || 'audio/webm' });
    if (!blob.size) {
      this.setVoiceStatus(this.voiceText('tooShort'), true);
      return;
    }
    const clipKey = VoiceoverStore.keyFor(session.gameKey, session.lang);
    const reader = new FileReader();
    reader.onerror = () => this.setVoiceStatus(this.voiceText('saveFailed'), true);
    reader.onload = () => {
      const buffer = reader.result;
      VoiceoverStore.put(clipKey, buffer).then(() => {
        this.voiceClips[clipKey] = true;
        this.voiceBuffers[clipKey] = buffer;
        this.setVoiceStatus(this.voiceText('saved'));
        this.renderVoiceModal();
      }).catch(() => this.setVoiceStatus(this.voiceText('saveFailed'), true));
    };
    reader.readAsArrayBuffer(blob);
  }

  playVoiceRecording(gameKey) {
    if (this.voiceRecording || !window.toddlerAudio) return;
    if (window.toddlerAudio.isMuted) {
      this.setVoiceStatus(this.voiceText('muted'), true);
      return;
    }
    const clipKey = VoiceoverStore.keyFor(gameKey, this.voiceLang);
    this.setVoiceStatus('');
    this.loadVoiceClip(clipKey).then((buffer) => {
      if (!buffer) { this.setVoiceStatus(this.voiceText('playFailed'), true); return; }
      window.toddlerAudio.ensureContext();
      window.toddlerAudio.playVoiceClip(buffer, (played) => {
        if (!played) this.setVoiceStatus(this.voiceText('playFailed'), true);
      });
    });
  }

  deleteVoiceRecording(gameKey) {
    if (this.voiceRecording) return;
    const clipKey = VoiceoverStore.keyFor(gameKey, this.voiceLang);
    if (window.toddlerAudio && window.toddlerAudio.stopVoiceClip) window.toddlerAudio.stopVoiceClip();
    VoiceoverStore.remove(clipKey).then(() => {
      delete this.voiceClips[clipKey];
      delete this.voiceBuffers[clipKey];
      this.setVoiceStatus(this.voiceText('removed'));
      this.renderVoiceModal();
    }).catch(() => this.setVoiceStatus(this.voiceText('saveFailed'), true));
  }

  openRewardsModal() {
    if (!this.rewardsModal || !window.ToddlerRewards) return;
    const lang = (window.toddlerAudio && window.toddlerAudio.currentLanguage) ? window.toddlerAudio.currentLanguage : 'hi';
    const unlockedList = window.ToddlerRewards.getUnlocked();
    const stickers = window.ToddlerRewards.stickers;

    if (this.stickersAlbumGrid) {
      this.stickersAlbumGrid.innerHTML = stickers.map((s) => {
        const isUnlocked = unlockedList.indexOf(s.id) !== -1;
        const title = s.title[lang] || s.title.en;
        const desc = s.desc[lang] || s.desc.en;
        return `
          <div class="sticker-album-card ${isUnlocked ? 'is-unlocked' : 'is-locked'}" data-id="${s.id}" title="${title}">
            <div class="sticker-icon-wrap">
              <span class="sticker-icon">${isUnlocked ? s.icon : '🔒'}</span>
              ${isUnlocked ? '<span class="sticker-sparkle-star">⭐</span>' : ''}
            </div>
            <div class="sticker-name">${isUnlocked ? title : (lang === 'hi' ? 'रहस्य उपहार' : 'Secret Gift')}</div>
            <div class="sticker-desc">${isUnlocked ? desc : (lang === 'hi' ? 'खेलकर अनलॉक करें' : 'Play to unlock')}</div>
          </div>
        `;
      }).join('');

      const cards = this.stickersAlbumGrid.querySelectorAll('.sticker-album-card.is-unlocked');
      cards.forEach((card) => {
        card.addEventListener('pointerdown', (e) => {
          e.preventDefault();
          const sid = card.dataset.id;
          const st = stickers.find((s) => s.id === sid);
          if (st && window.toddlerAudio) {
            card.classList.add('sticker-tapped');
            setTimeout(() => card.classList.remove('sticker-tapped'), 500);
            if (typeof window.toddlerAudio.playJhulaChime === 'function') {
              window.toddlerAudio.playJhulaChime(1046.5);
            } else {
              window.toddlerAudio.playTempleBell(1046.5);
            }
            const stTitle = st.title[lang] || st.title.en;
            const stDesc = st.desc[lang] || st.desc.en;
            window.toddlerAudio.speak(`${stTitle}! ${stDesc}`);
          }
        });
      });
    }

    if (window.toddlerAudio) {
      window.toddlerAudio.playTempleBell(1046.5);
      window.toddlerAudio.speak({
        hi: `लीला उपहार अलबम! आपके पास ${unlockedList.length} उपहार हैं!`,
        en: `Lila Stickers Album! You have collected ${unlockedList.length} gifts!`
      });
    }

    this.rewardsModal.classList.remove('hidden');
  }

  // INTERACTIVE ANIMATED BALA LILA STORYTELLER (100% Offline SVG + Voice)
  getStoryScenes() {
    return [
      {
        title: { hi: '१. माखन चोर कान्हा', en: '1. Makhan Chor Kanha' },
        caption: {
          hi: 'नन्हे कान्हा को मीठा माखन बहुत पसंद है! मटकी और कान्हा को छूकर देखें!',
          en: 'Little Kanha loves fresh sweet butter! Tap Kanha and the butter pot!'
        },
        bgClass: 'story-bg-gokul',
        actors: [
          { id: 'kanha', svgKey: 'balaKrishna', label: { hi: 'कान्हा', en: 'Kanha' }, sound: 'giggle', anim: 'story-bob' },
          { id: 'matka', svgKey: 'makhanMatka', label: { hi: 'माखन मटकी', en: 'Butter Pot' }, sound: 'makhan', anim: 'story-swing' }
        ]
      },
      {
        title: { hi: '२. गऊ माता और नन्हा बछड़ा', en: '2. Gau-Mata & Baby Calf' },
        caption: {
          hi: 'वृन्दावन की हरी घास में गऊ माता और बछड़ा खेलते हैं! दोनों को छूकर सुनें!',
          en: 'Gau-Mata and baby calf play in Vrindavan! Tap them to hear them moo!'
        },
        bgClass: 'story-bg-meadow',
        actors: [
          { id: 'cow', svgKey: 'gauMata', label: { hi: 'गऊ माता', en: 'Gau Mata' }, sound: 'cow', anim: 'story-bob' },
          { id: 'calf', svgKey: 'littleCalf', label: { hi: 'नन्हा बछड़ा', en: 'Baby Calf' }, sound: 'calf', anim: 'story-hop' }
        ]
      },
      {
        title: { hi: '३. यमुना तट पर बांसुरी व मयूर', en: '3. Yamuna Flute & Dancing Mayur' },
        caption: {
          hi: 'कान्हा की मधुर बांसुरी सुनकर सुन्दर मयूर नाच उठता है!',
          en: 'Hearing Kanha play the flute, the beautiful peacock dances with joy!'
        },
        bgClass: 'story-bg-yamuna',
        actors: [
          { id: 'kanha2', svgKey: 'mindfulKrishna', label: { hi: 'मुरलीधर', en: 'Flute Kanha' }, sound: 'flute', anim: 'story-bob' },
          { id: 'mayur', svgKey: 'mayur', label: { hi: 'मयूर', en: 'Peacock' }, sound: 'peacock', anim: 'story-hop' }
        ]
      }
    ];
  }

  openStoryModal() {
    if (!this.storyModal) return;
    this.storyIndex = 0;
    this.storyModal.classList.remove('hidden');
    this.renderStoryScene(true);
  }

  renderStoryScene(autoSpeak) {
    const scenes = this.getStoryScenes();
    const scene = scenes[this.storyIndex] || scenes[0];
    const lang = (window.toddlerAudio && window.toddlerAudio.currentLanguage) ? window.toddlerAudio.currentLanguage : 'hi';

    if (this.storyCaptionBox) {
      this.storyCaptionBox.innerHTML = `<div class="story-scene-title">${scene.title[lang] || scene.title.en}</div><p>${scene.caption[lang] || scene.caption.en}</p>`;
    }

    if (this.storyStageScene) {
      this.storyStageScene.className = 'story-stage-scene ' + scene.bgClass;
      this.storyStageScene.innerHTML = scene.actors.map(actor => {
        const svgMarkup = (typeof VedicAssets !== 'undefined' && VedicAssets[actor.svgKey]) ? VedicAssets[actor.svgKey] : '🦚';
        return `
          <button class="story-actor-btn ${actor.anim}" data-sound="${actor.sound}" data-label="${actor.label[lang] || actor.label.en}">
            <div class="story-actor-svg">${svgMarkup}</div>
            <span class="story-actor-label">${actor.label[lang] || actor.label.en}</span>
          </button>
        `;
      }).join('');

      const actorBtns = this.storyStageScene.querySelectorAll('.story-actor-btn');
      actorBtns.forEach(btn => {
        btn.addEventListener('pointerdown', (e) => {
          e.preventDefault();
          btn.classList.add('actor-excited');
          setTimeout(() => btn.classList.remove('actor-excited'), 700);
          const snd = btn.dataset.sound;
          const lbl = btn.dataset.label;
          if (window.toddlerAudio) {
            window.toddlerAudio.triggerHaptic('light');
            if (snd === 'giggle') window.toddlerAudio.playBabyGiggle();
            else if (snd === 'makhan') window.toddlerAudio.playMakhanPop();
            else if (snd === 'cow') window.toddlerAudio.playCowMoo();
            else if (snd === 'calf') window.toddlerAudio.playCalfMoo();
            else if (snd === 'flute') window.toddlerAudio.playDivineFlutePhrase();
            else if (snd === 'peacock') window.toddlerAudio.playPeacockCall();
            setTimeout(() => window.toddlerAudio.speak(lbl), 550);
          }
        });
      });
    }

    if (autoSpeak) {
      setTimeout(() => this.speakCurrentStoryScene(), 250);
    }
  }

  speakCurrentStoryScene() {
    const scenes = this.getStoryScenes();
    const scene = scenes[this.storyIndex] || scenes[0];
    const lang = (window.toddlerAudio && window.toddlerAudio.currentLanguage) ? window.toddlerAudio.currentLanguage : 'hi';
    if (window.toddlerAudio) {
      window.toddlerAudio.speak((scene.title[lang] || scene.title.en) + '! ' + (scene.caption[lang] || scene.caption.en));
    }
  }

  toggleFullscreen() {
    const doc = document;
    const root = doc.documentElement;
    const isFull = !!(doc.fullscreenElement || doc.webkitFullscreenElement);
    try {
      if (!isFull) {
        const request = root.requestFullscreen || root.webkitRequestFullscreen;
        if (!request) return;
        const result = request.call(root);
        if (result && typeof result.catch === 'function') {
          result.catch((err) => console.warn('Fullscreen request error:', err));
        }
      } else {
        const exit = doc.exitFullscreen || doc.webkitExitFullscreen;
        if (exit) exit.call(doc);
      }
    } catch (err) {
      console.warn('Fullscreen toggle error:', err);
    }
  }

  // Fullscreen can also end via Esc or a system gesture, so the button follows
  // the browser's real state. iPhone Safari has no page fullscreen: hide the button.
  bindFullscreenState() {
    if (!this.fullscreenBtn) return;
    const root = document.documentElement;
    if (!root.requestFullscreen && !root.webkitRequestFullscreen) {
      this.fullscreenBtn.classList.add('hidden');
      return;
    }
    const sync = () => {
      const isFull = !!(document.fullscreenElement || document.webkitFullscreenElement);
      this.fullscreenBtn.textContent = isFull ? '✖' : '⛶';
      this.fullscreenBtn.title = isFull ? 'Exit Fullscreen' : 'Toggle Fullscreen';
      this.syncKeyboardLock(isFull);
    };
    document.addEventListener('fullscreenchange', sync);
    document.addEventListener('webkitfullscreenchange', sync);
  }

  // Keyboard Lock (Chrome/Edge, secure pages only): while fullscreen, every key,
  // including Ctrl+W, Ctrl+T, Alt+Tab and the Windows key, goes to the game
  // instead of the browser or the OS. A tap on Esc no longer drops out of
  // fullscreen; the browser asks for a press-and-hold, which a toddler will not
  // manage. Released whenever fullscreen ends, however it ends.
  syncKeyboardLock(isFull) {
    const kb = navigator.keyboard;
    if (!kb || typeof kb.lock !== 'function') return;
    if (isFull) {
      kb.lock().catch(() => {});
    } else if (typeof kb.unlock === 'function') {
      try { kb.unlock(); } catch (e) { /* nothing was locked */ }
    }
  }

  // Grown-up dialogs close with Escape or a tap on the dimmed backdrop
  isAnyModalOpen() {
    return DISMISSIBLE_MODAL_IDS.concat(['screen-time-done-modal']).some((id) => {
      const el = document.getElementById(id);
      return el && !el.classList.contains('hidden');
    });
  }

  closeModal(modal) {
    if (!modal || modal.classList.contains('hidden')) return;
    modal.classList.add('hidden');
    if (modal === this.parentGateModal) this.gatePendingAction = null;
    if (modal === this.voiceModal) this.closeVoiceSession();
    if (modal === this.storyModal && window.toddlerAudio && window.toddlerAudio.stopSpeech) {
      window.toddlerAudio.stopSpeech();
    }
  }

  closeTopDismissibleModal() {
    for (let i = 0; i < DISMISSIBLE_MODAL_IDS.length; i++) {
      const el = document.getElementById(DISMISSIBLE_MODAL_IDS[i]);
      if (el && !el.classList.contains('hidden')) {
        this.closeModal(el);
        return true;
      }
    }
    return false;
  }

  bindModalDismissal() {
    DISMISSIBLE_MODAL_IDS.forEach((id) => {
      const modal = document.getElementById(id);
      if (!modal) return;
      modal.setAttribute('role', 'dialog');
      modal.setAttribute('aria-modal', 'true');
      modal.addEventListener('pointerdown', (e) => {
        if (e.target === modal) {
          e.preventDefault();
          this.closeModal(modal);
        }
      });
    });
  }

  // Offline support. Registered here (not inline in index.html) so the page can
  // run under a strict Content-Security-Policy with no inline scripts.
  registerServiceWorker() {
    if (!('serviceWorker' in navigator)) return;
    const register = () => {
      navigator.serviceWorker.register('./sw.js').catch((err) => {
        console.warn('Service Worker registration failed:', err);
      });
    };
    if (document.readyState === 'complete') register();
    else window.addEventListener('load', register);
  }
}

// Start app when DOM is ready
if (typeof window !== 'undefined') {
  window.ToddlerApp = ToddlerApp;
  window.ToddlerInputFilter = ToddlerInputFilter;
  window.addEventListener('DOMContentLoaded', () => {
    window.app = new ToddlerApp();
  });
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = { ToddlerApp, ToddlerInputFilter, GAME_CATALOG, VoiceoverStore, VOICE_PACK_FILE };
}
