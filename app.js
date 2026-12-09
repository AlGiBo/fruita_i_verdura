/**
 * Lletres amb Salut — Joc educatiu d'ortografia en català (lletra lligada)
 * Nivell 1: Text de la salut · Nivell 2: Repte D, R suau i RR forta
 * Desenvolupat en JavaScript pur (ES Module), sense dependències externes.
 */

const STORAGE_BEST_PREFIX = 'lletres_amb_salut_best_';
const STORAGE_SOUND_KEY = 'lletres_amb_salut_sound_enabled';

const SCENES = {
  1: {
    label: 'Frase 1 de 4',
    image: 'src/assets/images/escena_fruita_verdura_1796838507730.jpg',
    alt: 'Cistell ple de fruita i verdura fresca sobre una taula assolellada',
  },
  2: {
    label: 'Frase 2 de 4',
    image: 'src/assets/images/escena_aigua_esport_1796838508154.jpg',
    alt: 'Got d’aigua fresca, pilota de futbol, corda de saltar i sabatilles esportives al parc',
  },
  3: {
    label: 'Frase 3 de 4',
    image: 'src/assets/images/escena_dormir_forts_1796838507280.jpg',
    alt: 'Habitació acollidora amb finestra oberta a la lluna i la sortida del sol',
  },
  4: {
    label: 'Frase 4 de 4',
    image: 'src/assets/images/hero_salut_mascota_1796838506384.jpg',
    alt: 'Estrella somrient envoltada de fruita, verdura, aigua i una pilota',
  },
};

const FULL_STORY_SEGMENTS = [
  { text: 'Per tenir una bona ' },
  { text: 'salut', highlight: true },
  { text: ', hem de ' },
  { text: 'menjar', highlight: true },
  { text: ' ' },
  { text: 'fruita', highlight: true },
  { text: ' i ' },
  { text: 'verdura', highlight: true },
  { text: ' cada dia i no ' },
  { text: 'abusar', highlight: true },
  { text: ' dels ' },
  { text: 'dolços', highlight: true },
  { text: '. ' },
  { text: 'També', highlight: true },
  { text: ' hem de ' },
  { text: 'beure', highlight: true },
  { text: ' molta ' },
  { text: 'aigua', highlight: true },
  { text: ' i fer esport. Hem de dormir prou ' },
  { text: 'hores', highlight: true },
  { text: ' per ' },
  { text: 'recuperar', highlight: true },
  { text: " l'" },
  { text: 'energia', highlight: true },
  { text: '. ' },
  { text: 'Així', highlight: true },
  { text: ' ' },
  { text: 'creixerem', highlight: true },
  { text: ' sans i ' },
  { text: 'forts', highlight: true },
  { text: '!' },
];

const FULL_STORY_PLAIN = FULL_STORY_SEGMENTS.map((seg) => seg.text).join('');

/* ==========================================================================
   Nivell 1: Text de la salut (15 paraules)
   ========================================================================== */
const ROUNDS_SALUT = [
  {
    id: 's1',
    scene: 1,
    before: 'Per tenir una bona ',
    correct: 'salut',
    wrong: 'salud',
    after: ', hem de menjar fruita i verdura cada dia i no abusar dels dolços.',
    tip: 'En català «salut» acaba amb t.',
  },
  {
    id: 's2',
    scene: 1,
    before: 'Per tenir una bona salut, hem de ',
    correct: 'menjar',
    wrong: 'manjar',
    after: ' fruita i verdura cada dia i no abusar dels dolços.',
    tip: '«Menjar» comença amb e: men-jar.',
  },
  {
    id: 's3',
    scene: 1,
    before: 'Per tenir una bona salut, hem de menjar ',
    correct: 'fruita',
    wrong: 'fruyta',
    after: ' i verdura cada dia i no abusar dels dolços.',
    tip: '«Fruita» porta i llatina, no pas y.',
  },
  {
    id: 's4',
    scene: 1,
    before: 'Per tenir una bona salut, hem de menjar fruita i ',
    correct: 'verdura',
    wrong: 'berdura',
    after: ' cada dia i no abusar dels dolços.',
    tip: '«Verdura» s’escriu amb v, igual que «verd».',
  },
  {
    id: 's5',
    scene: 1,
    before: 'Per tenir una bona salut, hem de menjar fruita i verdura cada dia i no ',
    correct: 'abusar',
    wrong: 'avusar',
    after: ' dels dolços.',
    tip: '«Abusar» s’escriu amb b.',
  },
  {
    id: 's6',
    scene: 1,
    before: 'Per tenir una bona salut, hem de menjar fruita i verdura cada dia i no abusar dels ',
    correct: 'dolços',
    wrong: 'dolsos',
    after: '.',
    tip: '«Dolços» porta ce trencada (ç), ve de «dolç».',
  },
  {
    id: 's7',
    scene: 2,
    before: '',
    correct: 'També',
    wrong: 'Tanbé',
    after: ' hem de beure molta aigua i fer esport.',
    tip: 'Davant de b sempre escrivim m: tam-bé.',
  },
  {
    id: 's8',
    scene: 2,
    before: 'També hem de ',
    correct: 'beure',
    wrong: 'veure',
    after: ' molta aigua i fer esport.',
    tip: '«Beure» aigua va amb b (com «beguda»). Amb v és mirar amb els ulls.',
  },
  {
    id: 's9',
    scene: 2,
    before: 'També hem de beure molta ',
    correct: 'aigua',
    wrong: 'aiga',
    after: ' i fer esport.',
    tip: '«Aigua» porta una u després de la g: ai-gua.',
  },
  {
    id: 's10',
    scene: 3,
    before: 'Hem de dormir prou ',
    correct: 'hores',
    wrong: 'ores',
    after: " per recuperar l'energia.",
    tip: '«Hores» comença amb h muda (com «hora»).',
  },
  {
    id: 's11',
    scene: 3,
    before: 'Hem de dormir prou hores per ',
    correct: 'recuperar',
    wrong: 'recoperar',
    after: " l'energia.",
    tip: '«Recuperar» s’escriu amb u: re-cu-pe-rar.',
  },
  {
    id: 's12',
    scene: 3,
    before: "Hem de dormir prou hores per recuperar l'",
    correct: 'energia',
    wrong: 'enerjia',
    after: '.',
    tip: '«Energia» s’escriu amb g davant de la i.',
  },
  {
    id: 's13',
    scene: 4,
    before: '',
    correct: 'Així',
    wrong: 'Aichí',
    after: ' creixerem sans i forts!',
    tip: 'En català aquest so s’escriu amb ix: ai-xí.',
  },
  {
    id: 's14',
    scene: 4,
    before: 'Així ',
    correct: 'creixerem',
    wrong: 'creixarem',
    after: ' sans i forts!',
    tip: '«Creixerem» porta e al mig: crei-xe-rem.',
  },
  {
    id: 's15',
    scene: 4,
    before: 'Així creixerem sans i ',
    correct: 'forts',
    wrong: 'fors',
    after: '!',
    tip: '«Forts» conserva la t de «fort» abans de la s.',
  },
];

/* ==========================================================================
   Nivell 2: Repte D, R suau i RR forta (10 paraules)
   ========================================================================== */
const ROUNDS_DR = [
  {
    id: 'dr1',
    scene: 1,
    kicker: 'Repte D i R · d / r suau',
    before: 'Mengem fruita i verdura ',
    correct: 'cada',
    wrong: 'cara',
    after: ' dia.',
    tip: '«Cada» s’escriu amb d (ca-da). Amb r suau és «cara»!',
  },
  {
    id: 'dr2',
    scene: 3,
    kicker: 'Repte D i R · d / t final',
    before: "A l'hivern fa molt ",
    correct: 'fred',
    wrong: 'fret',
    after: " i ens posem l'abric.",
    tip: '«Fred» acaba amb d, com «freda» o «fredor».',
  },
  {
    id: 'dr3',
    scene: 1,
    kicker: 'Repte D i R · d / t final',
    before: 'El bròquil i les fulles són de color ',
    correct: 'verd',
    wrong: 'vert',
    after: '.',
    tip: '«Verd» acaba amb d, com «verda» i «verdura».',
  },
  {
    id: 'dr4',
    scene: 4,
    kicker: 'Repte D i R · d i r suau',
    before: 'A classe ens asseiem bé a la ',
    correct: 'cadira',
    wrong: 'carira',
    after: '.',
    tip: '«Cadira» porta d al mig i r suau al final: ca-di-ra.',
  },
  {
    id: 'dr5',
    scene: 2,
    kicker: 'Repte D i R · rr forta',
    before: 'Les flors i les plantes creixen a la ',
    correct: 'terra',
    wrong: 'tera',
    after: '.',
    tip: 'Quan la r sona forta entre dues vocals, escrivim rr: te-rra!',
  },
  {
    id: 'dr6',
    scene: 2,
    kicker: 'Repte D i R · r forta i d',
    before: 'La bicicleta gira ràpid sobre cada ',
    correct: 'roda',
    wrong: 'rora',
    after: '.',
    tip: '«Roda» comença amb r forta i porta d al mig: ro-da.',
  },
  {
    id: 'dr7',
    scene: 2,
    kicker: 'Repte D i R · grup dr',
    before: 'Al camí del parc hem trobat una ',
    correct: 'pedra',
    wrong: 'pera',
    after: ' molt llisa.',
    tip: '«Pedra» porta d i r juntes (pe-dra). La «pera» és una fruita!',
  },
  {
    id: 'dr8',
    scene: 2,
    kicker: 'Repte D i R · dues r',
    before: "Els ocells descansen a les branques d'un ",
    correct: 'arbre',
    wrong: 'abde',
    after: '.',
    tip: '«Arbre» porta dues r: ar-bre.',
  },
  {
    id: 'dr9',
    scene: 3,
    kicker: 'Repte D i R · r suau',
    before: 'Dormim prou hores per ',
    correct: 'recuperar',
    wrong: 'recupperar',
    after: " l'energia.",
    tip: '«Recuperar» s’escriu amb una sola p i dues r: re-cu-pe-rar.',
  },
  {
    id: 'dr10',
    scene: 3,
    kicker: 'Repte D i R · r / d final',
    before: 'A la nit hem de ',
    correct: 'dormir',
    wrong: 'dormid',
    after: ' bé per créixer forts.',
    tip: '«Dormir» acaba amb r, com «menjar» i «jugar».',
  },
];

const LEVELS = {
  salut: {
    id: 'salut',
    title: 'Nivell 1: Text de la salut',
    rounds: ROUNDS_SALUT,
    otherLevelId: 'dr',
    otherLevelButton: 'Provar el Nivell 2: Repte D i R',
  },
  dr: {
    id: 'dr',
    title: 'Nivell 2: Repte D i R',
    rounds: ROUNDS_DR,
    otherLevelId: 'salut',
    otherLevelButton: 'Provar el Nivell 1: Text de la salut',
  },
};

const PRAISE_MESSAGES = [
  'Molt bé!',
  'Fantàstic!',
  'Genial!',
  'Ben vist!',
  'Ho has encertat!',
];

/* ==========================================================================
   Web Audio API Sound Synthesizer (Zero external audio files)
   ========================================================================== */
class SoundEngine {
  constructor() {
    this.ctx = null;
    this.enabled = this.loadPreference();
  }

  loadPreference() {
    try {
      const saved = localStorage.getItem(STORAGE_SOUND_KEY);
      return saved === null ? true : saved === 'true';
    } catch {
      return true;
    }
  }

  setEnabled(value) {
    this.enabled = Boolean(value);
    try {
      localStorage.setItem(STORAGE_SOUND_KEY, String(this.enabled));
    } catch {
      // Ignore storage failures in restricted contexts
    }
  }

  ensureContext() {
    if (!this.enabled) return null;
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return null;
    if (!this.ctx) {
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  playTone(freq, startTime, duration, volume = 0.14, type = 'triangle') {
    const ctx = this.ctx;
    if (!ctx) return;

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, startTime);

    gain.gain.setValueAtTime(0.0001, startTime);
    gain.gain.exponentialRampToValueAtTime(volume, startTime + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(startTime);
    osc.stop(startTime + duration + 0.02);
  }

  playCorrect() {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    this.playTone(523.25, now, 0.18, 0.14, 'triangle');
    this.playTone(659.25, now + 0.08, 0.18, 0.14, 'triangle');
    this.playTone(783.99, now + 0.16, 0.22, 0.15, 'triangle');
    this.playTone(1046.5, now + 0.24, 0.34, 0.13, 'sine');
  }

  playWrong() {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    this.playTone(311.13, now, 0.16, 0.1, 'sine');
    this.playTone(261.63, now + 0.11, 0.2, 0.1, 'sine');
  }

  playReveal() {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    this.playTone(440, now, 0.16, 0.1, 'sine');
    this.playTone(554.37, now + 0.1, 0.22, 0.1, 'sine');
  }

  playVictory() {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const melody = [
      { f: 523.25, t: 0.0, d: 0.16 },
      { f: 659.25, t: 0.12, d: 0.16 },
      { f: 783.99, t: 0.24, d: 0.16 },
      { f: 1046.5, t: 0.38, d: 0.26 },
      { f: 783.99, t: 0.58, d: 0.15 },
      { f: 1046.5, t: 0.72, d: 0.45 },
    ];
    melody.forEach((n) => this.playTone(n.f, now + n.t, n.d, 0.15, 'triangle'));
  }
}

/* ==========================================================================
   Lightweight Canvas Confetti & Stars Engine
   ========================================================================== */
class ConfettiEngine {
  constructor(canvas) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.particles = [];
    this.rafId = null;
    this.colors = ['#0284c7', '#16a34a', '#f59e0b', '#ec4899', '#8b5cf6', '#14b8a6'];
    this.handleResize = this.resize.bind(this);
    window.addEventListener('resize', this.handleResize);
    this.resize();
  }

  resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    this.width = window.innerWidth;
    this.height = window.innerHeight;
    this.canvas.width = Math.floor(this.width * dpr);
    this.canvas.height = Math.floor(this.height * dpr);
    this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  prefersReducedMotion() {
    return window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  }

  burst(count = 36, originYRatio = 0.52) {
    if (this.prefersReducedMotion()) return;
    const originX = this.width * 0.5;
    const originY = this.height * originYRatio;

    for (let i = 0; i < count; i++) {
      const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.4;
      const speed = 3.5 + Math.random() * 6.5;
      this.particles.push({
        x: originX + (Math.random() - 0.5) * 80,
        y: originY + (Math.random() - 0.5) * 30,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 3.6,
        size: 5 + Math.random() * 6,
        color: this.colors[Math.floor(Math.random() * this.colors.length)],
        shape: Math.random() < 0.45 ? 'star' : 'rect',
        rotation: Math.random() * Math.PI * 2,
        vRot: (Math.random() - 0.5) * 0.18,
        alpha: 1,
        gravity: 0.16 + Math.random() * 0.06,
      });
    }

    if (!this.rafId) {
      this.loop();
    }
  }

  shower() {
    if (this.prefersReducedMotion()) return;
    this.burst(55, 0.35);
    setTimeout(() => this.burst(45, 0.45), 260);
  }

  clear() {
    this.particles = [];
    if (this.rafId) {
      cancelAnimationFrame(this.rafId);
      this.rafId = null;
    }
    this.ctx.clearRect(0, 0, this.width, this.height);
  }

  drawStar(ctx, r) {
    ctx.beginPath();
    for (let i = 0; i < 5; i++) {
      const outer = (i * 2 * Math.PI) / 5 - Math.PI / 2;
      const inner = outer + Math.PI / 5;
      const ox = Math.cos(outer) * r;
      const oy = Math.sin(outer) * r;
      const ix = Math.cos(inner) * (r * 0.46);
      const iy = Math.sin(inner) * (r * 0.46);
      if (i === 0) ctx.moveTo(ox, oy);
      else ctx.lineTo(ox, oy);
      ctx.lineTo(ix, iy);
    }
    ctx.closePath();
    ctx.fill();
  }

  loop() {
    const ctx = this.ctx;
    ctx.clearRect(0, 0, this.width, this.height);

    for (let i = this.particles.length - 1; i >= 0; i--) {
      const p = this.particles[i];
      p.x += p.vx;
      p.y += p.vy;
      p.vy += p.gravity;
      p.vx *= 0.985;
      p.rotation += p.vRot;
      p.alpha -= 0.012;

      if (p.alpha <= 0 || p.y > this.height + 40) {
        this.particles.splice(i, 1);
        continue;
      }

      ctx.save();
      ctx.globalAlpha = Math.max(0, p.alpha);
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rotation);
      ctx.fillStyle = p.color;

      if (p.shape === 'star') {
        this.drawStar(ctx, p.size);
      } else {
        ctx.fillRect(-p.size / 2, -p.size * 0.35, p.size, p.size * 0.7);
      }
      ctx.restore();
    }

    if (this.particles.length > 0) {
      this.rafId = requestAnimationFrame(() => this.loop());
    } else {
      this.rafId = null;
    }
  }
}

/* ==========================================================================
   Catalan Web Speech API (Text-to-Speech ca-ES)
   ========================================================================== */
const SpeechHelper = {
  autoTimer: null,
  cachedVoices: [],

  init() {
    if (!this.isSupported()) return;
    const loadVoices = () => {
      this.cachedVoices = window.speechSynthesis.getVoices() || [];
    };
    loadVoices();
    if ('onvoiceschanged' in window.speechSynthesis) {
      window.speechSynthesis.onvoiceschanged = loadVoices;
    }
  },

  isSupported() {
    return typeof window !== 'undefined' && 'speechSynthesis' in window;
  },

  stop() {
    if (this.autoTimer) {
      clearTimeout(this.autoTimer);
      this.autoTimer = null;
    }
    if (this.isSupported()) {
      window.speechSynthesis.cancel();
    }
    dom.btnSpeakWord.classList.remove('is-speaking');
  },

  pickCatalanVoice() {
    const voices = this.cachedVoices.length
      ? this.cachedVoices
      : window.speechSynthesis.getVoices() || [];
    return (
      voices.find((v) => v.lang.toLowerCase() === 'ca-es') ||
      voices.find((v) => v.lang.toLowerCase().startsWith('ca')) ||
      null
    );
  },

  speak(text, { rate = 0.85, highlightWordBtn = false } = {}) {
    if (!this.isSupported() || !text) return;
    if (this.autoTimer) {
      clearTimeout(this.autoTimer);
      this.autoTimer = null;
    }
    window.speechSynthesis.cancel();

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'ca-ES';
    utterance.rate = rate;
    const voice = this.pickCatalanVoice();
    if (voice) {
      utterance.voice = voice;
    }

    if (highlightWordBtn) {
      utterance.onstart = () => dom.btnSpeakWord.classList.add('is-speaking');
      utterance.onend = () => dom.btnSpeakWord.classList.remove('is-speaking');
      utterance.onerror = () => dom.btnSpeakWord.classList.remove('is-speaking');
    } else {
      dom.btnSpeakWord.classList.remove('is-speaking');
    }

    window.speechSynthesis.speak(utterance);
  },

  speakWordAuto(word) {
    if (!this.isSupported() || !sound.enabled || !word) return;
    if (this.autoTimer) {
      clearTimeout(this.autoTimer);
    }
    this.autoTimer = setTimeout(() => {
      this.autoTimer = null;
      if (state.screen === 'PLAYING' && !state.roundResolved) {
        this.speak(word, { rate: 0.82, highlightWordBtn: true });
      }
    }, 150);
  },
};

/* ==========================================================================
   SVG Icons (Static inline templates)
   ========================================================================== */
const ICONS = {
  check:
    '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>',
  hint:
    '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"></circle><line x1="12" y1="8" x2="12" y2="12"></line><circle cx="12" cy="16" r="0.6" fill="currentColor"></circle></svg>',
  star:
    '<svg class="star-svg {CLASS}" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon></svg>',
};

/* ==========================================================================
   Game Controller
   ========================================================================== */
const sound = new SoundEngine();
const confetti = new ConfettiEngine(document.getElementById('confetti-canvas'));

const state = {
  screen: 'START', // 'START' | 'PLAYING' | 'VICTORY'
  levelId: 'salut', // 'salut' | 'dr'
  mode: 'order', // 'order' | 'shuffle'
  rounds: [],
  currentIndex: 0,
  currentOptions: [], // [{ text, isCorrect }, ...]
  score: 0,
  firstTryCorrect: 0,
  hadMistakeThisRound: false,
  roundResolved: false,
};

const dom = {
  brandHome: document.getElementById('brand-home'),
  hudMeta: document.getElementById('hud-meta'),
  hudProgress: document.getElementById('hud-progress'),
  hudScore: document.getElementById('hud-score'),
  progressTrack: document.getElementById('progress-track'),
  progressFill: document.getElementById('progress-fill'),
  btnSound: document.getElementById('btn-sound'),
  iconSoundOn: document.getElementById('icon-sound-on'),
  iconSoundOff: document.getElementById('icon-sound-off'),
  labelSound: document.getElementById('label-sound'),
  btnRestartTop: document.getElementById('btn-restart-top'),

  screenStart: document.getElementById('screen-start'),
  screenPlay: document.getElementById('screen-play'),
  screenVictory: document.getElementById('screen-victory'),

  levelCards: document.querySelectorAll('.level-card'),
  modeButtons: document.querySelectorAll('.mode-btn'),
  btnStart: document.getElementById('btn-start'),
  bestScoreNote: document.getElementById('best-score-note'),

  sceneImage: document.getElementById('scene-image'),
  sentenceLabel: document.getElementById('sentence-label'),
  btnSpeak: document.getElementById('btn-speak'),
  btnSpeakWord: document.getElementById('btn-speak-word'),
  sentenceText: document.getElementById('sentence-text'),

  optionButtons: [document.getElementById('option-0'), document.getElementById('option-1')],
  optionTexts: [document.getElementById('option-0-text'), document.getElementById('option-1-text')],
  optionStatuses: [
    document.getElementById('option-0-status'),
    document.getElementById('option-1-status'),
  ],

  feedbackBar: document.getElementById('feedback-bar'),
  feedbackIcon: document.getElementById('feedback-icon'),
  feedbackTitle: document.getElementById('feedback-title'),
  feedbackTip: document.getElementById('feedback-tip'),
  btnReveal: document.getElementById('btn-reveal'),
  btnNext: document.getElementById('btn-next'),
  btnNextLabel: document.getElementById('btn-next-label'),

  victoryStars: document.getElementById('victory-stars'),
  victoryHeading: document.getElementById('victory-heading'),
  victorySummary: document.getElementById('victory-summary'),
  storySheetTitle: document.getElementById('story-sheet-title'),
  btnSpeakStory: document.getElementById('btn-speak-story'),
  btnSpeakStoryLabel: document.getElementById('btn-speak-story-label'),
  fullStoryText: document.getElementById('full-story-text'),
  btnPlayAgain: document.getElementById('btn-play-again'),
  btnSwitchLevel: document.getElementById('btn-switch-level'),
  btnSwitchLevelLabel: document.getElementById('btn-switch-level-label'),
};

function shuffleArray(items) {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function getBestScore(levelId) {
  try {
    const raw = localStorage.getItem(`${STORAGE_BEST_PREFIX}${levelId}`);
    const num = Number(raw);
    return Number.isFinite(num) && num > 0 ? num : 0;
  } catch {
    return 0;
  }
}

function saveBestScore(levelId, score) {
  const prev = getBestScore(levelId);
  if (score > prev) {
    try {
      localStorage.setItem(`${STORAGE_BEST_PREFIX}${levelId}`, String(score));
    } catch {
      // Ignore storage errors
    }
    return true;
  }
  return false;
}

function getFullSentence(round) {
  return `${round.before}${round.correct}${round.after}`;
}

/**
 * Renderitza una paraula dins d'una targeta.
 * Si highlightDR és true, destaca les lletres 'd' en blau i les 'r'/'rr' en vermell
 * sense trencar els traços de la lletra lligada.
 */
function renderWordText(containerEl, word, highlightDR = false) {
  containerEl.textContent = '';
  if (!highlightDR) {
    containerEl.textContent = word;
    return;
  }

  const parts = word.split(/(rr|r|d)/gi);
  parts.forEach((part) => {
    if (!part) return;
    const lower = part.toLowerCase();
    if (lower === 'd') {
      const span = document.createElement('span');
      span.className = 'hl-d';
      span.textContent = part;
      containerEl.appendChild(span);
    } else if (lower === 'r' || lower === 'rr') {
      const span = document.createElement('span');
      span.className = 'hl-r';
      span.textContent = part;
      containerEl.appendChild(span);
    } else {
      containerEl.appendChild(document.createTextNode(part));
    }
  });
}

function updateSoundUI() {
  const on = sound.enabled;
  dom.iconSoundOn.hidden = !on;
  dom.iconSoundOff.hidden = on;
  dom.labelSound.textContent = on ? 'So activat' : 'Silenciat';
  dom.btnSound.setAttribute('aria-pressed', String(!on));
  dom.btnSound.setAttribute('aria-label', on ? 'Silenciar els sons' : 'Activar els sons');
}

function updateBestScoreDisplay() {
  const level = LEVELS[state.levelId];
  const best = getBestScore(state.levelId);
  const maxScore = level.rounds.length * 10;
  if (best > 0) {
    dom.bestScoreNote.textContent = `Rècord: ${best} / ${maxScore} punts`;
    dom.bestScoreNote.hidden = false;
  } else {
    dom.bestScoreNote.hidden = true;
  }
}

function syncLevelCards() {
  dom.levelCards.forEach((card) => {
    const active = card.dataset.level === state.levelId;
    card.classList.toggle('is-active', active);
    card.setAttribute('aria-checked', String(active));
  });
  updateBestScoreDisplay();
}

function syncModeButtons() {
  dom.modeButtons.forEach((btn) => {
    const active = btn.dataset.mode === state.mode;
    btn.classList.toggle('is-active', active);
    btn.setAttribute('aria-pressed', String(active));
  });
}

function showScreen(screenName) {
  state.screen = screenName;
  dom.screenStart.hidden = screenName !== 'START';
  dom.screenPlay.hidden = screenName !== 'PLAYING';
  dom.screenVictory.hidden = screenName !== 'VICTORY';

  const inGame = screenName === 'PLAYING';
  dom.hudMeta.hidden = !inGame;
  dom.progressTrack.hidden = !inGame;
  dom.btnRestartTop.hidden = screenName === 'START';

  if (screenName === 'START') {
    updateBestScoreDisplay();
  }
}

function updateHUD() {
  const total = state.rounds.length;
  const currentNum = Math.min(state.currentIndex + 1, total);
  dom.hudProgress.textContent = `Paraula ${currentNum} / ${total}`;
  dom.hudScore.textContent = `${state.score} punts`;

  const completed = state.roundResolved ? state.currentIndex + 1 : state.currentIndex;
  const pct = total > 0 ? Math.round((completed / total) * 100) : 0;
  dom.progressFill.style.width = `${pct}%`;
  dom.progressTrack.setAttribute('aria-valuemax', String(total));
  dom.progressTrack.setAttribute('aria-valuenow', String(completed));
}

function renderSentence(round, filledWord = null) {
  dom.sentenceText.textContent = '';

  if (round.before) {
    dom.sentenceText.appendChild(document.createTextNode(round.before));
  }

  const blankSpan = document.createElement('span');
  blankSpan.className = filledWord ? 'sentence-blank is-filled' : 'sentence-blank';
  blankSpan.textContent = filledWord || '_____';
  dom.sentenceText.appendChild(blankSpan);

  if (round.after) {
    dom.sentenceText.appendChild(document.createTextNode(round.after));
  }
}

function setFeedback(kind, title, tip = '') {
  dom.feedbackBar.classList.remove('is-idle', 'is-correct', 'is-wrong');
  dom.feedbackBar.classList.add(`is-${kind}`);

  if (kind === 'correct') {
    dom.feedbackIcon.innerHTML = ICONS.check;
  } else if (kind === 'wrong') {
    dom.feedbackIcon.innerHTML = ICONS.hint;
  } else {
    dom.feedbackIcon.innerHTML = '';
  }

  dom.feedbackTitle.textContent = title;
  dom.feedbackTip.textContent = '';

  if (typeof tip === 'function') {
    tip(dom.feedbackTip);
    dom.feedbackTip.hidden = false;
  } else if (tip) {
    dom.feedbackTip.textContent = tip;
    dom.feedbackTip.hidden = false;
  } else {
    dom.feedbackTip.hidden = true;
  }
}

function renderDRLegendTip(containerEl) {
  containerEl.appendChild(document.createTextNode('Mira les lletres: '));

  const dSpan = document.createElement('span');
  dSpan.className = 'legend-d';
  dSpan.textContent = 'd en blau';
  containerEl.appendChild(dSpan);

  containerEl.appendChild(document.createTextNode(' · '));

  const rSpan = document.createElement('span');
  rSpan.className = 'legend-r';
  rSpan.textContent = 'r / rr en vermell';
  containerEl.appendChild(rSpan);

  containerEl.appendChild(document.createTextNode('. Torna-ho a provar!'));
}

function renderRound() {
  SpeechHelper.stop();
  const round = state.rounds[state.currentIndex];
  const scene = SCENES[round.scene];

  state.hadMistakeThisRound = false;
  state.roundResolved = false;

  // Randomize left/right (or top/bottom) order every single turn
  const correctFirst = Math.random() < 0.5;
  state.currentOptions = correctFirst
    ? [
        { text: round.correct, isCorrect: true },
        { text: round.wrong, isCorrect: false },
      ]
    : [
        { text: round.wrong, isCorrect: false },
        { text: round.correct, isCorrect: true },
      ];

  // Update scene illustration and context sentence
  dom.sentenceLabel.textContent = round.kicker || scene.label;
  dom.sceneImage.hidden = false;
  dom.sceneImage.nextElementSibling.hidden = true;
  dom.sceneImage.src = scene.image;
  dom.sceneImage.alt = scene.alt;
  renderSentence(round, null);

  // Render the two large word buttons without color highlight on first try
  dom.optionButtons.forEach((btn, idx) => {
    const opt = state.currentOptions[idx];
    btn.disabled = false;
    btn.classList.remove('is-correct', 'is-wrong', 'is-dimmed');
    renderWordText(dom.optionTexts[idx], opt.text, false);
    dom.optionStatuses[idx].textContent = '';
    btn.setAttribute('aria-label', `Opció ${idx + 1}: ${opt.text}`);
  });

  // Reset feedback bar
  dom.btnReveal.hidden = true;
  dom.btnNext.hidden = true;
  setFeedback('idle', 'Escolta la paraula i toca la que està ben escrita.');

  updateHUD();

  // Auto-play the word in Catalan (ca-ES) at the start of every new round
  SpeechHelper.speakWordAuto(round.correct);
}

function handleOptionClick(index) {
  if (state.screen !== 'PLAYING' || state.roundResolved) return;

  const round = state.rounds[state.currentIndex];
  const chosen = state.currentOptions[index];
  const clickedBtn = dom.optionButtons[index];
  const otherIndex = index === 0 ? 1 : 0;
  const otherBtn = dom.optionButtons[otherIndex];

  if (chosen.isCorrect) {
    state.roundResolved = true;
    const pointsEarned = state.hadMistakeThisRound ? 5 : 10;
    state.score += pointsEarned;
    if (!state.hadMistakeThisRound) {
      state.firstTryCorrect += 1;
    }

    clickedBtn.classList.add('is-correct');
    clickedBtn.disabled = true;
    dom.optionStatuses[index].textContent = 'Correcta';

    otherBtn.disabled = true;
    if (!otherBtn.classList.contains('is-wrong')) {
      otherBtn.classList.add('is-dimmed');
    }

    renderSentence(round, round.correct);

    const praise = PRAISE_MESSAGES[state.currentIndex % PRAISE_MESSAGES.length];
    setFeedback('correct', `${praise} +${pointsEarned} punts`, round.tip);

    dom.btnReveal.hidden = true;
    const isLast = state.currentIndex === state.rounds.length - 1;
    dom.btnNextLabel.textContent = isLast ? 'Veure el resultat' : 'Següent paraula';
    dom.btnNext.hidden = false;

    sound.playCorrect();
    confetti.burst(34, 0.56);
    updateHUD();
  } else {
    // Second-attempt visual aid: do NOT reveal solution immediately.
    // Highlight 'd' in blue and 'r'/'rr' in red on BOTH cards so the child can compare!
    state.hadMistakeThisRound = true;
    clickedBtn.classList.add('is-wrong');
    clickedBtn.disabled = true;
    dom.optionStatuses[index].textContent = 'Torna-ho a provar';

    state.currentOptions.forEach((opt, idx) => {
      renderWordText(dom.optionTexts[idx], opt.text, true);
    });

    setFeedback('wrong', "Fixa't bé en la D i la R!", renderDRLegendTip);
    dom.btnReveal.hidden = true;
    sound.playWrong();
  }
}

function handleRevealCorrect() {
  if (state.screen !== 'PLAYING' || state.roundResolved) return;

  const round = state.rounds[state.currentIndex];
  state.roundResolved = true;

  state.currentOptions.forEach((opt, idx) => {
    const btn = dom.optionButtons[idx];
    btn.disabled = true;
    if (opt.isCorrect) {
      btn.classList.add('is-correct');
      dom.optionStatuses[idx].textContent = 'Correcta';
    } else if (!btn.classList.contains('is-wrong')) {
      btn.classList.add('is-dimmed');
    }
  });

  renderSentence(round, round.correct);
  setFeedback('correct', `La paraula correcta és «${round.correct}».`, round.tip);

  dom.btnReveal.hidden = true;
  const isLast = state.currentIndex === state.rounds.length - 1;
  dom.btnNextLabel.textContent = isLast ? 'Veure el resultat' : 'Següent paraula';
  dom.btnNext.hidden = false;

  sound.playReveal();
  updateHUD();
}

function handleNextRound() {
  if (state.screen !== 'PLAYING' || !state.roundResolved) return;

  if (state.currentIndex < state.rounds.length - 1) {
    state.currentIndex += 1;
    renderRound();
  } else {
    showVictoryScreen();
  }
}

function renderVictoryReview() {
  dom.fullStoryText.textContent = '';

  if (state.levelId === 'salut') {
    dom.storySheetTitle.textContent = 'El text complet ben escrit';
    dom.btnSpeakStoryLabel.textContent = 'Escolta el text';

    FULL_STORY_SEGMENTS.forEach((seg) => {
      if (seg.highlight) {
        const span = document.createElement('span');
        span.className = 'story-word-ok';
        span.textContent = seg.text;
        dom.fullStoryText.appendChild(span);
      } else {
        dom.fullStoryText.appendChild(document.createTextNode(seg.text));
      }
    });
  } else {
    dom.storySheetTitle.textContent = 'Paraules superades del Repte D i R';
    dom.btnSpeakStoryLabel.textContent = 'Escolta les paraules';

    const listWrap = document.createElement('div');
    listWrap.className = 'dr-word-list';

    ROUNDS_DR.forEach((round) => {
      const item = document.createElement('span');
      item.className = 'dr-word-item lligada';
      renderWordText(item, round.correct, true);
      listWrap.appendChild(item);
    });

    dom.fullStoryText.appendChild(listWrap);
  }
}

function showVictoryScreen() {
  SpeechHelper.stop();
  const level = LEVELS[state.levelId];
  const total = state.rounds.length;
  const maxScore = total * 10;
  const ratio = state.score / maxScore;

  let starsEarned = 1;
  let heading = 'Has completat el nivell!';
  if (ratio >= 0.85) {
    starsEarned = 3;
    heading = 'Excel·lent! Ets un crac de les lletres!';
  } else if (ratio >= 0.6) {
    starsEarned = 2;
    heading = 'Molt bona feina!';
  }

  const isNewRecord = saveBestScore(state.levelId, state.score);

  dom.victoryStars.innerHTML = [1, 2, 3]
    .map((n) => ICONS.star.replace('{CLASS}', n <= starsEarned ? 'is-earned' : 'is-empty'))
    .join('');
  dom.victoryStars.setAttribute('aria-label', `${starsEarned} de 3 estrelles aconseguides`);

  dom.victoryHeading.textContent = heading;
  const recordText = isNewRecord ? ' · Nou rècord!' : '';
  dom.victorySummary.textContent = `${level.title} · ${state.score} / ${maxScore} punts · ${state.firstTryCorrect} de ${total} a la primera${recordText}`;

  dom.btnSwitchLevelLabel.textContent = level.otherLevelButton;

  renderVictoryReview();
  showScreen('VICTORY');

  sound.playVictory();
  confetti.shower();
}

function startGame(levelOverride = null) {
  SpeechHelper.stop();
  confetti.clear();

  if (levelOverride && LEVELS[levelOverride]) {
    state.levelId = levelOverride;
    syncLevelCards();
  }

  const baseRounds = LEVELS[state.levelId].rounds;
  state.rounds = state.mode === 'shuffle' ? shuffleArray(baseRounds) : [...baseRounds];
  state.currentIndex = 0;
  state.score = 0;
  state.firstTryCorrect = 0;
  state.hadMistakeThisRound = false;
  state.roundResolved = false;

  showScreen('PLAYING');
  renderRound();
}

function returnToStart() {
  SpeechHelper.stop();
  confetti.clear();
  showScreen('START');
}

/* ==========================================================================
   Event Listeners & Initialization
   ========================================================================== */
function init() {
  SpeechHelper.init();
  updateSoundUI();
  syncLevelCards();
  syncModeButtons();

  // Show speech controls when Web Speech API is supported
  if (SpeechHelper.isSupported()) {
    dom.btnSpeak.hidden = false;
    dom.btnSpeakStory.hidden = false;
    dom.btnSpeakWord.hidden = false;
  } else {
    dom.btnSpeakWord.hidden = true;
  }

  dom.brandHome.addEventListener('click', (e) => {
    e.preventDefault();
    returnToStart();
  });

  dom.btnSound.addEventListener('click', () => {
    sound.setEnabled(!sound.enabled);
    updateSoundUI();
    if (!sound.enabled) {
      SpeechHelper.stop();
    } else {
      sound.playReveal();
    }
  });

  dom.btnRestartTop.addEventListener('click', () => {
    returnToStart();
  });

  dom.levelCards.forEach((card) => {
    card.addEventListener('click', () => {
      const nextLevel = card.dataset.level;
      if (nextLevel && LEVELS[nextLevel]) {
        state.levelId = nextLevel;
        syncLevelCards();
      }
    });
  });

  dom.modeButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      state.mode = btn.dataset.mode === 'shuffle' ? 'shuffle' : 'order';
      syncModeButtons();
    });
  });

  dom.btnStart.addEventListener('click', () => {
    startGame();
  });

  dom.optionButtons.forEach((btn, idx) => {
    btn.addEventListener('click', () => handleOptionClick(idx));
  });

  dom.btnReveal.addEventListener('click', handleRevealCorrect);
  dom.btnNext.addEventListener('click', handleNextRound);

  // Big speaker button: repeat target word in Catalan
  dom.btnSpeakWord.addEventListener('click', () => {
    const round = state.rounds[state.currentIndex];
    if (round) {
      SpeechHelper.speak(round.correct, { rate: 0.82, highlightWordBtn: true });
    }
  });

  // Sentence speaker button: read full sentence in Catalan
  dom.btnSpeak.addEventListener('click', () => {
    const round = state.rounds[state.currentIndex];
    if (round) {
      SpeechHelper.speak(getFullSentence(round), { rate: 0.86, highlightWordBtn: false });
    }
  });

  // Victory review speaker button
  dom.btnSpeakStory.addEventListener('click', () => {
    if (state.levelId === 'salut') {
      SpeechHelper.speak(FULL_STORY_PLAIN, { rate: 0.86 });
    } else {
      const wordsText = ROUNDS_DR.map((r) => r.correct).join('. ');
      SpeechHelper.speak(wordsText, { rate: 0.82 });
    }
  });

  dom.btnPlayAgain.addEventListener('click', () => {
    startGame(state.levelId);
  });

  dom.btnSwitchLevel.addEventListener('click', () => {
    const otherId = LEVELS[state.levelId].otherLevelId;
    startGame(otherId);
  });

  // Keyboard support for desktop classrooms & accessibility
  document.addEventListener('keydown', (e) => {
    if (state.screen !== 'PLAYING') return;

    if (e.key === 'r' || e.key === 'R') {
      const round = state.rounds[state.currentIndex];
      if (round) {
        e.preventDefault();
        SpeechHelper.speak(round.correct, { rate: 0.82, highlightWordBtn: true });
      }
      return;
    }

    if (!state.roundResolved) {
      if (e.key === '1' || e.key === 'ArrowLeft') {
        if (!dom.optionButtons[0].disabled) {
          e.preventDefault();
          handleOptionClick(0);
        }
      } else if (e.key === '2' || e.key === 'ArrowRight') {
        if (!dom.optionButtons[1].disabled) {
          e.preventDefault();
          handleOptionClick(1);
        }
      }
    } else if (e.key === 'Enter' || e.key === ' ') {
      if (document.activeElement !== dom.btnSpeak && document.activeElement !== dom.btnSpeakWord) {
        e.preventDefault();
        handleNextRound();
      }
    }
  });

  showScreen('START');
}

init();
