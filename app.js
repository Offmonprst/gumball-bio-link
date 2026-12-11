/**
 * The Amazing World of Gumball: Elmore Bio Link Interactivity
 * Built with vanilla JavaScript, Web Audio API, and full accessibility.
 */

document.addEventListener('DOMContentLoaded', () => {
  // --- Character Data & Themes ---
  const characters = {
    gumball: {
      name: 'Gumball Watterson',
      subtitle: 'Warga Elmore Paling Santai • Juara 1 Kabur dari Masalah',
      status: 'Status: Menghindari detensi Miss Simian',
      statusDotColor: '#10B981',
      avatarClass: 'svg-gumball',
      soundFreq: 440
    },
    darwin: {
      name: 'Darwin Watterson',
      subtitle: 'Ikan Mas Berkaki • Duta Kebaikan & Sahabat Sejati',
      status: 'Status: Sedang memuji semua orang di Elmore',
      statusDotColor: '#34D399',
      avatarClass: 'svg-darwin',
      soundFreq: 587
    },
    anais: {
      name: 'Anais Watterson',
      subtitle: 'Anak Jenius Keluarga • Satu-satunya yang Punya Akal Sehat',
      status: 'Status: Mengerjakan PR kalkulus tingkat universitas',
      statusDotColor: '#F59E0B',
      avatarClass: 'svg-anais',
      soundFreq: 784
    }
  };

  // --- Quotes Collection ---
  const elmoreQuotes = [
    {
      text: 'Kalau kamu gagal di percobaan pertama, ya sudah berarti kamu memang tidak ditakdirkan untuk itu.',
      author: 'Gumball Watterson'
    },
    {
      text: 'Terkadang hal terbaik yang bisa kita lakukan adalah tidak melakukan apa-apa dan makan sosis.',
      author: 'Richard Watterson'
    },
    {
      text: 'Dunia ini mungkin aneh, tapi setidaknya kita menghadapinya bersama-sama!',
      author: 'Darwin Watterson'
    },
    {
      text: 'Aku dikelilingi oleh orang-orang yang membuatku mempertanyakan teori evolusi.',
      author: 'Anais Watterson'
    },
    {
      text: 'Kenapa harus lari pagi kalau kamu bisa lari dari tanggung jawab?',
      author: 'Gumball Watterson'
    },
    {
      text: 'Hari yang buruk bukan berarti hidupmu buruk. Tapi kalau setiap hari buruk, mungkin kamu ada di Elmore.',
      author: 'Gumball Watterson'
    },
    {
      text: 'Kenyataan itu terlalu keras, makanya aku lebih memilih berada di dunia kartun.',
      author: 'Darwin Watterson'
    }
  ];

  let currentQuoteIndex = 0;
  let isSoundEnabled = true;

  // --- Elements ---
  const soundToggleBtn = document.getElementById('sound-toggle-btn');
  const soundSvg = document.getElementById('sound-svg');
  const soundIconOnPath = 'M14 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77s-2.99-7.86-7-8.77zm-2.5 9.07L7.83 8.63H4v6.74h3.83l3.67 3.67V12.3zM16.5 12c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02z';
  const soundIconOffPath = 'M16.5 12c0-1.77-1.02-3.29-2.5-4.03v2.21l2.45 2.45c.03-.2.05-.41.05-.63zm2.5 0c0 .94-.2 1.82-.54 2.64l1.51 1.51C20.63 14.91 21 13.5 21 12c0-4.28-2.99-7.86-7-8.77v2.06c2.89.86 5 3.54 5 6.71zM4.27 3L3 4.27l4.73 4.73H4v6h4l5 5v-6.73l4.25 4.25c-.67.52-1.42.93-2.25 1.18v2.06c1.38-.31 2.63-.95 3.69-1.81L19.73 21 21 19.73l-9-9L4.27 3zM12 4L9.91 6.09 12 8.18V4z';
  const nextQuoteBtn = document.getElementById('next-quote-btn');
  const quoteText = document.getElementById('quote-text');
  const quoteAuthor = document.getElementById('quote-author');
  const shareBtn = document.getElementById('share-btn');
  const shareModal = document.getElementById('share-modal');
  const closeModalBtn = document.getElementById('close-modal-btn');
  const copyUrlBtn = document.getElementById('copy-url-btn');
  const shareUrlInput = document.getElementById('share-url-input');
  const toast = document.getElementById('toast');
  const toastMessage = document.getElementById('toast-message');
  const seasonModalBtn = document.getElementById('season-modal-btn');
  const seasonModal = document.getElementById('season-modal');
  const closeSeasonModalBtn = document.getElementById('close-season-modal-btn');

  // Set default share URL input
  if (shareUrlInput) {
    shareUrlInput.value = window.location.href.split('#')[0];
  }

  // --- Cartoon Audio Synthesizer (Web Audio API) ---
  let audioCtx = null;

  function initAudio() {
    if (!audioCtx) {
      const AudioContextClass = window.AudioContext || window.webkitAudioContext;
      if (AudioContextClass) {
        audioCtx = new AudioContextClass();
      }
    }
  }

  function playCartoonPop(frequency = 500, type = 'sine') {
    if (!isSoundEnabled) return;
    try {
      initAudio();
      if (!audioCtx) return;
      if (audioCtx.state === 'suspended') {
        audioCtx.resume();
      }

      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();

      osc.type = type;
      osc.frequency.setValueAtTime(frequency, audioCtx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(frequency * 1.8, audioCtx.currentTime + 0.08);

      gain.gain.setValueAtTime(0.2, audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.12);

      osc.connect(gain);
      gain.connect(audioCtx.destination);

      osc.start();
      osc.stop(audioCtx.currentTime + 0.12);
    } catch (e) {
      // Audio fallback silent
    }
  }

  function playBoingSound() {
    if (!isSoundEnabled) return;
    try {
      initAudio();
      if (!audioCtx) return;
      if (audioCtx.state === 'suspended') {
        audioCtx.resume();
      }

      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();

      osc.type = 'triangle';
      const now = audioCtx.currentTime;
      osc.frequency.setValueAtTime(220, now);
      osc.frequency.exponentialRampToValueAtTime(660, now + 0.15);
      osc.frequency.exponentialRampToValueAtTime(330, now + 0.25);

      gain.gain.setValueAtTime(0.25, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.28);

      osc.connect(gain);
      gain.connect(audioCtx.destination);

      osc.start();
      osc.stop(now + 0.28);
    } catch (e) {
      // Audio fallback silent
    }
  }

  // --- Sound Toggle Handler ---
  if (soundToggleBtn && soundSvg) {
    soundToggleBtn.addEventListener('click', () => {
      isSoundEnabled = !isSoundEnabled;
      const pathEl = soundSvg.querySelector('path');
      if (isSoundEnabled) {
        if (pathEl) pathEl.setAttribute('d', soundIconOnPath);
        soundToggleBtn.title = 'Efek Suara: Nyala';
        soundToggleBtn.setAttribute('aria-label', 'Matikan efek suara kartun');
        playCartoonPop(600);
        showToast('Efek suara kartun diaktifkan! 🔊');
      } else {
        if (pathEl) pathEl.setAttribute('d', soundIconOffPath);
        soundToggleBtn.title = 'Efek Suara: Mati';
        soundToggleBtn.setAttribute('aria-label', 'Nyalakan efek suara kartun');
        showToast('Efek suara kartun dimatikan! 🔇');
      }
    });
  }

  // --- Quote Generator Handler ---
  if (nextQuoteBtn) {
    nextQuoteBtn.addEventListener('click', () => {
      playCartoonPop(520, 'triangle');
      let newIndex;
      do {
        newIndex = Math.floor(Math.random() * elmoreQuotes.length);
      } while (newIndex === currentQuoteIndex && elmoreQuotes.length > 1);

      currentQuoteIndex = newIndex;
      const quote = elmoreQuotes[currentQuoteIndex];

      if (quoteText && quoteAuthor) {
        quoteText.style.opacity = '0';
        setTimeout(() => {
          quoteText.textContent = `"${quote.text}"`;
          quoteAuthor.textContent = quote.author;
          quoteText.style.opacity = '1';
        }, 120);
      }
    });
  }

  // --- Toast Notification Helper ---
  let toastTimeout = null;
  function showToast(message) {
    if (!toast || !toastMessage) return;
    toastMessage.textContent = message;
    toast.removeAttribute('hidden');

    if (toastTimeout) clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => {
      toast.setAttribute('hidden', '');
    }, 2800);
  }

  // --- Share Modal Handler ---
  if (shareBtn && shareModal) {
    shareBtn.addEventListener('click', () => {
      playCartoonPop(480);
      if (typeof shareModal.showModal === 'function') {
        shareModal.showModal();
      } else {
        // Fallback for browsers without native dialog support
        shareModal.setAttribute('open', '');
      }
    });
  }

  if (closeModalBtn && shareModal) {
    closeModalBtn.addEventListener('click', () => {
      playCartoonPop(320);
      if (typeof shareModal.close === 'function') {
        shareModal.close();
      } else {
        shareModal.removeAttribute('open');
      }
    });
  }

  // Close modal when clicking backdrop
  if (shareModal) {
    shareModal.addEventListener('click', (event) => {
      const rect = shareModal.getBoundingClientRect();
      const isInDialog = (
        rect.top <= event.clientY &&
        event.clientY <= rect.top + rect.height &&
        rect.left <= event.clientX &&
        event.clientX <= rect.left + rect.width
      );
      if (!isInDialog) {
        shareModal.close();
      }
    });
  }

  // Season Modal Handlers
  if (seasonModalBtn && seasonModal) {
    seasonModalBtn.addEventListener('click', () => {
      playCartoonPop(600);
      if (typeof seasonModal.showModal === 'function') {
        seasonModal.showModal();
      } else {
        seasonModal.setAttribute('open', '');
      }
    });
  }

  if (closeSeasonModalBtn && seasonModal) {
    closeSeasonModalBtn.addEventListener('click', () => {
      playCartoonPop(320);
      if (typeof seasonModal.close === 'function') {
        seasonModal.close();
      } else {
        seasonModal.removeAttribute('open');
      }
    });
  }

  // Close Season Modal when clicking backdrop
  if (seasonModal) {
    seasonModal.addEventListener('click', (event) => {
      const rect = seasonModal.getBoundingClientRect();
      const isInDialog = (
        rect.top <= event.clientY &&
        event.clientY <= rect.top + rect.height &&
        rect.left <= event.clientX &&
        event.clientX <= rect.left + rect.width
      );
      if (!isInDialog) {
        if (typeof seasonModal.close === 'function') {
          seasonModal.close();
        } else {
          seasonModal.removeAttribute('open');
        }
      }
    });
  }

  // --- Dynamic Seasons Database Loader & Renderer ---
  const defaultSeasonsData = {
    title: "Daftar Season",
    subtitle: "The Amazing World of Gumball • Total 6 Season & 240 Episode",
    seasons: [
      {
        id: "season-1",
        title: "Season 1",
        years: "2011 - 2012",
        episodes: "36 Episode",
        description: "Episode pembuka: The DVD • Penutup: The Fight",
        url: "https://en.wikipedia.org/wiki/The_Amazing_World_of_Gumball_season_1",
        isSpecial: false
      },
      {
        id: "season-2",
        title: "Season 2",
        years: "2012 - 2013",
        episodes: "40 Episode",
        description: "Episode pembuka: The Remote • Penutup: The Finale",
        url: "https://en.wikipedia.org/wiki/The_Amazing_World_of_Gumball_season_2",
        isSpecial: false
      },
      {
        id: "season-3",
        title: "Season 3",
        years: "2014 - 2015",
        episodes: "40 Episode",
        description: "Episode pembuka: The Kids • Penutup: The Money",
        url: "https://en.wikipedia.org/wiki/The_Amazing_World_of_Gumball_season_3",
        isSpecial: false
      },
      {
        id: "season-4",
        title: "Season 4",
        years: "2015 - 2016",
        episodes: "40 Episode",
        description: "Episode pembuka: The Return • Penutup: The Disaster",
        url: "https://en.wikipedia.org/wiki/The_Amazing_World_of_Gumball_season_4",
        isSpecial: false
      },
      {
        id: "season-5",
        title: "Season 5",
        years: "2016 - 2017",
        episodes: "40 Episode",
        description: "Episode pembuka: The Rerun • Penutup: The Line",
        url: "https://en.wikipedia.org/wiki/The_Amazing_World_of_Gumball_season_5",
        isSpecial: false
      },
      {
        id: "season-6",
        title: "Season 6",
        years: "2018 - 2019",
        episodes: "44 Episode",
        description: "Episode pembuka: The Rival • Penutup: The Inquisition",
        url: "https://en.wikipedia.org/wiki/The_Amazing_World_of_Gumball_season_6",
        isSpecial: false
      },
      {
        id: "special",
        title: "Spesial & Miniseri",
        years: "2019 - 2021",
        episodes: "14 Episode",
        description: "Darwin's Yearbook (6 eps) & The Gumball Chronicles (8 eps)",
        url: "https://en.wikipedia.org/wiki/List_of_The_Amazing_World_of_Gumball_episodes#Special_episodes",
        isSpecial: true
      }
    ]
  };

  function renderSeasonsList(data) {
    const container = document.getElementById('season-modal-list');
    const subTitleEl = document.getElementById('season-modal-sub');
    const headingEl = document.getElementById('season-modal-heading');

    if (headingEl && data.title) headingEl.textContent = data.title;
    if (subTitleEl && data.subtitle) subTitleEl.textContent = data.subtitle;
    if (!container || !Array.isArray(data.seasons)) return;

    container.innerHTML = data.seasons.map(item => `
      <a href="${item.url || '#'}" target="_blank" rel="noopener noreferrer" class="season-list-item ${item.isSpecial ? 'season-special-item' : ''}" aria-label="Buka rincian ${item.title}">
        <div class="season-item-header">
          <div class="season-item-left">
            <span class="season-badge-tag">${item.title}</span>
            <span class="season-years">${item.years}</span>
          </div>
          <div class="season-item-right">
            <span class="season-eps-count ${item.isSpecial ? 'season-special-eps' : ''}">${item.episodes}</span>
            <svg viewBox="0 0 24 24" class="season-arrow-icon" aria-hidden="true"><path fill="currentColor" d="M10 6L8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z"/></svg>
          </div>
        </div>
        <p class="season-item-desc">${item.description}</p>
      </a>
    `).join('');

    container.querySelectorAll('.season-list-item').forEach(link => {
      link.addEventListener('click', () => {
        playCartoonPop(520);
      });
    });
  }

  async function loadSeasonsDatabase() {
    try {
      const response = await fetch('seasons.json?v=' + Date.now());
      if (response.ok) {
        const jsonData = await response.json();
        renderSeasonsList(jsonData);
        return;
      }
    } catch (e) {
      console.warn('Menggunakan fallback data seasons:', e);
    }
    renderSeasonsList(defaultSeasonsData);
  }

  loadSeasonsDatabase();

  // Copy URL Button Handler
  if (copyUrlBtn && shareUrlInput) {
    copyUrlBtn.addEventListener('click', async () => {
      playCartoonPop(700);
      const urlToCopy = shareUrlInput.value || window.location.href;
      let copied = false;
      try {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          await navigator.clipboard.writeText(urlToCopy);
          copied = true;
        }
      } catch (err) {
        // Fallback to execCommand
      }

      if (!copied) {
        try {
          shareUrlInput.focus();
          shareUrlInput.select();
          copied = document.execCommand('copy');
        } catch (e) {
          copied = false;
        }
      }

      if (copied) {
        showToast('Link bio berhasil disalin ke papan klip! 📋');
      } else {
        shareUrlInput.focus();
        shareUrlInput.select();
        showToast('Teks link telah ditandai, silakan tekan Salin / Ctrl+C! 📋');
      }

      if (shareModal && typeof shareModal.close === 'function') {
        setTimeout(() => shareModal.close(), 600);
      }
    });
  }

  // Add click sound to interactive liquid glass buttons
  const liquidLinks = document.querySelectorAll('.liquid-glass-btn, .social-pill-btn');
  liquidLinks.forEach(link => {
    link.addEventListener('click', () => {
      playCartoonPop(550);
    });
  });

  // Discord Social Pill: copy username to clipboard + toast feedback
  const discordProfileBtn = document.getElementById('discord-profile-btn');
  if (discordProfileBtn) {
    const discordLabel = discordProfileBtn.querySelector('.social-label');
    let discordResetTimer = null;
    discordProfileBtn.addEventListener('click', () => {
      const username = discordProfileBtn.dataset.username || 'thisdarwindc.id';
      const finishCopy = () => {
        showToast(`Username Discord disalin: ${username}`);
        if (discordLabel) {
          discordLabel.textContent = 'Disalin!';
          if (discordResetTimer) clearTimeout(discordResetTimer);
          discordResetTimer = setTimeout(() => {
            discordLabel.textContent = 'Discord';
          }, 2000);
        }
      };

      if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
        navigator.clipboard.writeText(username).then(finishCopy).catch(() => {
          finishCopy();
        });
      } else {
        const tmp = document.createElement('input');
        tmp.value = username;
        document.body.appendChild(tmp);
        tmp.select();
        try { document.execCommand('copy'); } catch (_) {}
        document.body.removeChild(tmp);
        finishCopy();
      }
    });
  }

  // ==========================================================================
  // SERENE LIQUID GLASS 4-SECOND LOADING SCREEN (GPU-DECODED 30FPS CANVAS)
  // ==========================================================================
  const loadingScreen = document.getElementById('loading-screen');
  const loadingProgressBar = document.getElementById('loading-progress-bar');
  const loadingPercentText = document.getElementById('loading-percent-text');
  const loadingStatusText = document.getElementById('loading-status-text');
  const darwinStage = document.getElementById('loading-darwin-stage');
  const darwinCanvas = document.getElementById('loading-darwin-canvas');
  const cornerContainer = document.querySelector('.corner-darwins-container');

  function triggerCornerEntrance() {
    if (cornerContainer && !cornerContainer.classList.contains('corners-active')) {
      cornerContainer.classList.add('corners-active');
    }
    const deferredAudio = document.getElementById('darwin-spotify-audio');
    if (deferredAudio && deferredAudio.preload === 'none') {
      deferredAudio.preload = 'metadata';
    }
  }

  if (loadingScreen) {
    const startTime = performance.now();
    const duration = 4000; // 4 seconds timeout requested by user
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const statusStages = [
      { at: 0, text: 'Menghindari Miss Simian...' },
      { at: 1200, text: 'Mengikat tali sepatu hijau...' },
      { at: 2400, text: 'Menyiapkan lagu China Timur...' },
      { at: 3600, text: 'Selamat datang di Elmore! ✨' }
    ];

    // 109 unique pose crops [sx, sy, sw, sh, dx, dy] in 408x230 space (frozen holds removed)
    const DARWIN_FRAMES = [
      [799,1509,113,78,65,78],[535,1151,135,135,89,21],[1348,1296,128,95,134,11],[106,1509,126,84,140,15],
      [0,820,163,175,156,21],[626,820,218,170,162,38],[636,1509,161,82,220,126],[1379,1151,160,128,220,80],
      [1271,997,159,146,221,62],[1432,997,159,146,221,62],[377,1151,156,136,224,72],[1568,1413,156,85,224,123],
      [672,1151,134,135,236,68],[1005,820,145,166,225,38],[165,820,146,173,235,31],[313,820,147,173,234,31],
      [1152,820,146,166,241,38],[261,997,138,149,249,55],[486,1509,148,83,251,120],[0,1413,166,94,225,114],
      [1478,1296,280,95,111,113],[1153,1413,293,86,100,123],[1726,1413,225,85,100,119],[1676,1151,151,125,72,78],
      [1559,820,123,158,50,45],[401,997,122,149,44,54],[1684,820,127,156,27,48],[1813,820,146,153,14,51],
      [1300,820,127,159,16,45],[1429,820,128,159,14,45],[0,1296,155,115,0,89],[1829,1151,145,119,0,85],
      [1493,621,135,182,16,21],[789,417,152,198,15,5],[943,417,163,198,15,5],[1064,997,205,147,17,57],
      [787,1296,188,96,51,102],[1853,997,128,143,112,55],[234,1509,130,84,127,114],[1424,1509,147,61,112,137],
      [1760,1296,158,95,105,103],[1541,1151,133,127,140,72],[1593,997,127,144,152,55],[1722,997,129,144,151,55],
      [0,1151,128,143,151,56],[1244,1151,133,134,147,65],[0,1596,153,45,134,154],[1800,1509,140,55,140,143],
      [846,820,157,168,191,28],[977,1296,115,96,253,15],[168,1413,115,94,254,11],[285,1413,115,94,255,10],
      [1448,1413,118,86,258,20],[914,1509,124,78,258,39],[1285,1509,137,65,254,51],[1139,1509,144,71,248,51],
      [1094,1296,252,96,90,22],[576,1413,116,90,60,16],[0,1509,104,85,39,15],[1040,1509,97,74,42,15],
      [1034,1413,117,88,9,11],[366,1509,118,84,3,11],[462,820,162,173,5,19],[808,1151,175,135,26,61],
      [1306,621,185,183,93,19],[402,1413,172,93,146,0],[694,1413,169,90,156,0],[865,1413,167,90,157,0],
      [527,0,150,204,169,0],[326,1296,225,102,151,106],[553,1296,232,100,145,108],[1573,1509,225,61,150,147],
      [157,1296,167,115,181,90],[130,1151,122,141,225,62],[254,1151,121,141,226,62],[985,1151,122,135,226,68],
      [1109,1151,133,135,214,68],[525,997,127,149,219,54],[0,997,129,152,218,51],[131,997,128,152,219,51],
      [654,997,134,148,213,55],[790,997,135,148,212,55],[927,997,135,148,212,55],[259,211,260,203,145,0],
      [521,211,259,203,145,0],[782,211,262,203,141,0],[1323,211,263,202,140,0],[1588,211,262,202,141,0],
      [523,417,264,199,140,0],[262,0,263,208,141,0],[679,0,262,204,146,0],[1108,417,264,198,135,0],
      [1374,417,275,198,129,0],[1046,211,275,203,128,5],[1651,417,271,198,129,0],[943,0,264,204,135,0],
      [1209,0,264,204,135,0],[0,417,262,202,139,0],[1475,0,261,204,139,0],[1738,0,264,204,140,0],
      [0,621,252,197,156,0],[780,621,259,193,140,0],[264,417,257,202,151,0],[254,621,263,197,145,0],
      [1630,621,259,181,141,0],[0,211,257,204,151,0],[519,621,259,196,145,0],[0,0,260,209,139,0],
      [1041,621,263,186,145,0]
    ];

    // 120-step 30fps timeline (33.33ms/tick = exact 2 vsyncs at 60Hz, 4.00s total)
    const DARWIN_TIMELINE = [];
    for (let i = 0; i <= 74; i++) DARWIN_TIMELINE.push(i);
    [75, 76, 76, 77, 78, 79, 79, 80, 81, 81, 82, 82].forEach(idx => DARWIN_TIMELINE.push(idx));
    for (let i = 83; i <= 108; i++) DARWIN_TIMELINE.push(i);
    [106, 107, 107, 108, 108, 108, 108].forEach(idx => DARWIN_TIMELINE.push(idx));

    const frameStepMs = 1000 / 30; // 33.333ms synced with 60Hz/120Hz displays
    const canvasCtx = darwinCanvas ? darwinCanvas.getContext('2d', { alpha: true }) : null;
    let spriteSource = null;
    let animStartTime = null;
    let lastDrawnFrame = -1;
    let loadingFinished = false;
    let rafId = 0;

    function drawDarwinFrame(frameIdx) {
      if (!canvasCtx || !spriteSource || frameIdx === lastDrawnFrame) return;
      lastDrawnFrame = frameIdx;
      const [sx, sy, sw, sh, dx, dy] = DARWIN_FRAMES[frameIdx];
      canvasCtx.clearRect(0, 0, 408, 230);

      // Dynamic lightweight ground shadow based on Darwin's altitude above ground
      const bottomY = dy + sh;
      const heightRatio = Math.max(0.25, Math.min(1, bottomY / 212));
      const shadowRx = Math.max(18, Math.min(70, sw * 0.36 * heightRatio));
      const shadowAlpha = 0.06 + 0.12 * heightRatio;
      canvasCtx.fillStyle = `rgba(12, 74, 110, ${shadowAlpha.toFixed(3)})`;
      canvasCtx.beginPath();
      canvasCtx.ellipse(dx + sw * 0.5, 212, shadowRx, 5.5, 0, 0, Math.PI * 2);
      canvasCtx.fill();

      canvasCtx.drawImage(spriteSource, sx, sy, sw, sh, dx, dy, sw, sh);
    }

    function activateFallback() {
      if (darwinCanvas) darwinCanvas.style.display = 'none';
      if (darwinStage && !darwinStage.querySelector('.loading-darwin-picture')) {
        const pic = document.createElement('picture');
        pic.className = 'loading-darwin-picture';
        const src = document.createElement('source');
        src.srcset = 'assets/darwin-walk-origins.webp';
        src.type = 'image/webp';
        const img = document.createElement('img');
        img.src = 'assets/darwin-walk-origins.gif';
        img.alt = 'Darwin Watterson berjalan ceria';
        img.className = 'loading-darwin-anim';
        img.width = 480;
        img.height = 270;
        pic.appendChild(src);
        pic.appendChild(img);
        darwinStage.appendChild(pic);
      }
    }

    if (darwinCanvas && canvasCtx) {
      const sheetImg = new Image();
      sheetImg.decoding = 'async';
      sheetImg.src = 'assets/darwin-walk-sheet-hq.webp';

      const onDecoded = () => {
        if (typeof createImageBitmap === 'function') {
          createImageBitmap(sheetImg).then(bmp => {
            spriteSource = bmp;
            animStartTime = performance.now();
            drawDarwinFrame(reducedMotion ? 76 : DARWIN_TIMELINE[0]);
            darwinCanvas.classList.add('is-ready');
          }).catch(() => {
            spriteSource = sheetImg;
            animStartTime = performance.now();
            drawDarwinFrame(reducedMotion ? 76 : DARWIN_TIMELINE[0]);
            darwinCanvas.classList.add('is-ready');
          });
        } else {
          spriteSource = sheetImg;
          animStartTime = performance.now();
          drawDarwinFrame(reducedMotion ? 76 : DARWIN_TIMELINE[0]);
          darwinCanvas.classList.add('is-ready');
        }
      };

      sheetImg.onload = () => {
        if (typeof sheetImg.decode === 'function') {
          sheetImg.decode().then(onDecoded).catch(onDecoded);
        } else {
          onDecoded();
        }
      };
      sheetImg.onerror = activateFallback;
    } else {
      activateFallback();
    }

    function tickLoading(now) {
      const elapsed = now - startTime;
      const progress = Math.min(1, elapsed / duration);

      if (loadingProgressBar) {
        loadingProgressBar.style.transform = `scaleX(${progress.toFixed(4)})`;
      }
      if (loadingPercentText) {
        loadingPercentText.textContent = `${Math.round(progress * 100)}%`;
      }

      for (let i = statusStages.length - 1; i >= 0; i--) {
        if (elapsed >= statusStages[i].at) {
          if (loadingStatusText && loadingStatusText.textContent !== statusStages[i].text) {
            loadingStatusText.textContent = statusStages[i].text;
          }
          break;
        }
      }

      if (spriteSource && !reducedMotion && animStartTime !== null) {
        const animElapsed = Math.max(0, now - animStartTime);
        const step = Math.floor(animElapsed / frameStepMs) % DARWIN_TIMELINE.length;
        drawDarwinFrame(DARWIN_TIMELINE[step]);
      }

      if (elapsed >= duration && !loadingFinished) {
        loadingFinished = true;
        setTimeout(() => {
          loadingScreen.classList.add('is-loaded');
          // Trigger corner Darwins slide-in right as loading screen dissolves
          setTimeout(triggerCornerEntrance, 200);
          setTimeout(() => {
            if (rafId) cancelAnimationFrame(rafId);
            loadingScreen.style.display = 'none';
            if (spriteSource && typeof spriteSource.close === 'function') {
              spriteSource.close();
              spriteSource = null;
            }
          }, 850);
        }, 100);
      }

      if (loadingScreen.style.display !== 'none') {
        rafId = requestAnimationFrame(tickLoading);
      }
    }

    rafId = requestAnimationFrame(tickLoading);
  } else {
    // Fallback if loading screen element is omitted
    setTimeout(triggerCornerEntrance, 250);
  }

  // 4 Screen Corners Darwin Character Interaction
  const cornerDarwinButtons = document.querySelectorAll('.corner-darwin-btn');
  const cornerSounds = {
    tl: 640,
    tr: 750,
    bl: 560,
    br: 480
  };
  const cornerReactions = {
    tl: 'Darwin: Halo dari sudut kiri atas! ✨',
    tr: 'Darwin: Mengintip ceria dari sudut kanan atas! 🐟',
    bl: 'Darwin: Menjaga sudut kiri bawah dengan sepatu hijau! 👟',
    br: 'Darwin: Melompat gembira dari sudut kanan bawah! 🌟'
  };

  cornerDarwinButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const corner = btn.getAttribute('data-corner') || 'tl';
      const freq = cornerSounds[corner] || 550;
      playCartoonPop(freq, 'triangle');

      btn.classList.remove('sticker-wobble');
      void btn.offsetWidth;
      btn.classList.add('sticker-wobble');

      if (typeof showToast === 'function' && cornerReactions[corner]) {
        showToast(cornerReactions[corner]);
      }
    });
  });

  // ==========================================================================
  // SERENE LIQUID GLASS MUSIC PLAYER CONTROLLER
  // ==========================================================================
  const musicCard = document.getElementById('darwin-music-player');
  const musicAudio = document.getElementById('darwin-spotify-audio');
  const playBtn = document.getElementById('music-play-btn');
  const playSvg = document.getElementById('play-svg');
  const pauseSvg = document.getElementById('pause-svg');
  const playText = document.getElementById('play-btn-text');
  const vinylDisc = document.getElementById('music-vinyl');
  const progressRail = document.getElementById('music-progress-rail');
  const progressFill = document.getElementById('music-progress-fill');
  const progressThumb = document.getElementById('music-progress-thumb');
  const currentTimeLabel = document.getElementById('music-current-time');
  const totalTimeLabel = document.getElementById('music-total-time');
  const replayBtn = document.getElementById('music-replay-btn');
  const volBtn = document.getElementById('music-vol-btn');

  if (musicAudio && playBtn) {
    function formatTime(seconds) {
      if (isNaN(seconds) || seconds < 0) return '0:00';
      const mins = Math.floor(seconds / 60);
      const secs = Math.floor(seconds % 60);
      return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
    }

    function updatePlayState(isPlaying) {
      if (!musicCard) return;
      if (isPlaying) {
        musicCard.classList.add('is-playing');
        if (vinylDisc) vinylDisc.classList.add('is-playing');
        if (playSvg) playSvg.style.display = 'none';
        if (pauseSvg) pauseSvg.style.display = 'block';
        if (playText) playText.textContent = 'Jeda Lagu';
        playBtn.setAttribute('title', 'Jeda lagu');
        playBtn.setAttribute('aria-label', 'Jeda lagu China Timur');
      } else {
        musicCard.classList.remove('is-playing');
        if (vinylDisc) vinylDisc.classList.remove('is-playing');
        if (playSvg) playSvg.style.display = 'block';
        if (pauseSvg) pauseSvg.style.display = 'none';
        if (playText) playText.textContent = 'Putar Lagu';
        playBtn.setAttribute('title', 'Putar lagu');
        playBtn.setAttribute('aria-label', 'Putar lagu China Timur');
      }
    }

    playBtn.addEventListener('click', () => {
      playCartoonPop(560);
      if (musicAudio.paused) {
        musicAudio.play().then(() => {
          updatePlayState(true);
        }).catch(err => {
          console.warn('Playback error:', err);
        });
      } else {
        musicAudio.pause();
        updatePlayState(false);
      }
    });

    musicAudio.addEventListener('loadedmetadata', () => {
      if (totalTimeLabel && !isNaN(musicAudio.duration)) {
        totalTimeLabel.textContent = formatTime(musicAudio.duration);
      }
    });

    musicAudio.addEventListener('timeupdate', () => {
      const cur = musicAudio.currentTime;
      const dur = musicAudio.duration || 30;
      if (currentTimeLabel) currentTimeLabel.textContent = formatTime(cur);
      const percent = (cur / dur) * 100;
      if (progressFill) progressFill.style.width = `${percent}%`;
      if (progressThumb) progressThumb.style.left = `${percent}%`;
      if (progressRail) progressRail.setAttribute('aria-valuenow', Math.round(percent));
    });

    musicAudio.addEventListener('ended', () => {
      updatePlayState(false);
      if (progressFill) progressFill.style.width = '0%';
      if (progressThumb) progressThumb.style.left = '0%';
      if (currentTimeLabel) currentTimeLabel.textContent = '0:00';
      if (playText) playText.textContent = 'Putar Lagi';
    });

    // Seeking on Progress Rail
    if (progressRail) {
      function seekAudio(e) {
        const rect = progressRail.getBoundingClientRect();
        const clientX = e.touches ? e.touches[0].clientX : e.clientX;
        const clickX = Math.max(0, Math.min(clientX - rect.left, rect.width));
        const percent = clickX / rect.width;
        if (musicAudio.duration) {
          musicAudio.currentTime = percent * musicAudio.duration;
        }
      }

      progressRail.addEventListener('click', (e) => {
        playCartoonPop(620);
        seekAudio(e);
      });
    }

    // Replay Button
    if (replayBtn) {
      replayBtn.addEventListener('click', () => {
        playCartoonPop(600);
        musicAudio.currentTime = 0;
        musicAudio.play().then(() => {
          updatePlayState(true);
        });
      });
    }

    // Volume / Mute Toggle
    if (volBtn) {
      volBtn.addEventListener('click', () => {
        musicAudio.muted = !musicAudio.muted;
        playCartoonPop(musicAudio.muted ? 420 : 680);
        volBtn.title = musicAudio.muted ? 'Bunyikan lagu' : 'Bisukan lagu';
        volBtn.style.opacity = musicAudio.muted ? '0.5' : '1';
        if (typeof showToast === 'function') {
          showToast(musicAudio.muted ? 'Lagu dibisukan 🔇' : 'Suara lagu aktif 🔊');
        }
      });
    }
  }
});
