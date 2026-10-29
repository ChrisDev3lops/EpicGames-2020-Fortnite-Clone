// Fortnite replica — carousel + overlays + mobile nav (guarded for subpages)

(function () {
  const $ = (id) => document.getElementById(id);

  /* ---------------- MOBILE MENU ---------------- */
  const burger = $('burger');
  const mobileMenu = $('mobileMenu');
  if (burger && mobileMenu) {
    burger.addEventListener('click', () => mobileMenu.classList.toggle('is-open'));
  }

  /* ---------------- HERO CAROUSEL ---------------- */
  const hero = $('hero');
  const slides = Array.from(document.querySelectorAll('.slide'));
  const dotsWrap = $('dots');
  const prevBtn = $('prevBtn');
  const nextBtn = $('nextBtn');
  const AUTOPLAY_MS = 6500;
  let index = 0;
  let timer = null;
  let dots = [];

  if (hero && slides.length && dotsWrap) {
    dots = slides.map((_, i) => {
      const d = document.createElement('button');
      d.setAttribute('aria-label', 'Go to slide ' + (i + 1));
      d.addEventListener('click', () => goTo(i, true));
      dotsWrap.appendChild(d);
      return d;
    });

    if (nextBtn) nextBtn.addEventListener('click', () => next(true));
    if (prevBtn) prevBtn.addEventListener('click', () => prev(true));

    hero.addEventListener('mouseenter', () => clearInterval(timer));
    hero.addEventListener('mouseleave', restart);

    let touchX = null;
    hero.addEventListener('touchstart', (e) => { touchX = e.touches[0].clientX; }, { passive: true });
    hero.addEventListener('touchend', (e) => {
      if (touchX === null) return;
      const dx = e.changedTouches[0].clientX - touchX;
      if (Math.abs(dx) > 50) (dx < 0 ? next(true) : prev(true));
      touchX = null;
    }, { passive: true });

    render();
    restart();
  }

  function render() {
    slides.forEach((s, i) => s.classList.toggle('is-active', i === index));
    dots.forEach((d, i) => d.classList.toggle('is-active', i === index));
  }

  function goTo(n, user) {
    index = (n + slides.length) % slides.length;
    render();
    if (user) restart();
  }

  function next(user) { goTo(index + 1, user); }
  function prev(user) { goTo(index - 1, user); }

  function restart() {
    clearInterval(timer);
    timer = setInterval(() => next(false), AUTOPLAY_MS);
  }

  /* ---------- "HOW WOULD YOU LIKE TO PLAY?" OVERLAY ---------- */
  const platformOverlay = $('platformOverlay');
  const downloadBtn = $('downloadBtn');
  const platformClose = $('platformClose');

  if (platformOverlay && downloadBtn && platformClose) {
    downloadBtn.addEventListener('click', (e) => { e.preventDefault(); openPlatform(); });
    platformClose.addEventListener('click', closePlatform);
  }

  function openPlatform() {
    platformOverlay.classList.add('is-open');
    platformOverlay.setAttribute('aria-hidden', 'false');
  }
  function closePlatform() {
    platformOverlay.classList.remove('is-open');
    platformOverlay.setAttribute('aria-hidden', 'true');
  }

  /* ---------------- TRAILER VIDEO MODAL ---------------- */
  const videoModal = $('videoModal');
  const videoFrame = $('videoFrame');
  const trailerBtn = $('trailerBtn');
  const videoClose = $('videoClose');
  const VIDEO_ID = 'JgPXMxW7zJk'; // C2S2 Top Secret trailer

  if (videoModal && videoFrame && trailerBtn && videoClose) {
    trailerBtn.addEventListener('click', (e) => { e.preventDefault(); openVideo(); });
    videoClose.addEventListener('click', closeVideo);
    videoModal.addEventListener('click', (e) => { if (e.target === videoModal) closeVideo(); });
  }

  function openVideo() {
    videoFrame.src = 'https://www.youtube.com/embed/' + VIDEO_ID + '?autoplay=1&rel=0';
    videoModal.classList.add('is-open');
    videoModal.setAttribute('aria-hidden', 'false');
  }
  function closeVideo() {
    videoFrame.src = '';
    videoModal.classList.remove('is-open');
    videoModal.setAttribute('aria-hidden', 'true');
  }

  /* ---------------- PATCH NOTES DETAIL OVERLAY ---------------- */
  const PATCH_DATA = {
    'v12.41': {
      title: 'Classified v12.41 Patch Notes',
      date: 'Apr 21, 2020',
      sections: [
        { name: 'Updates', items: [
          'Backend stability improvements for Chapter 2 - Season 2',
          'Item shop rotation now refreshes correctly at daily reset',
          'Reduced matchmaking queue times across all regions'
        ]},
        { name: 'Notes', items: [
          'Split-screen is temporarily disabled on console',
          'Replay system may desync after extended sessions',
          'Battle Pass progress is saved server-side'
        ]},
        { name: 'Patches', items: [
          'Fixed a crash when signing in with an Epic account',
          'Fixed Battle Pass page failing to load for some players',
          'Fixed incorrect V-Bucks balance display in the lobby',
          'Fixed character models flickering on low-end devices'
        ]}
      ]
    },
    'v12.40': {
      title: 'Classified v12.40 Patch Notes',
      date: 'Mar 31, 2020',
      sections: [
        { name: 'Updates', items: [
          'Weapon balancing pass on shotguns and SMGs',
          'Matchmaking ruleset updated for faster lobbies',
          'Performance improvements on all platforms'
        ]},
        { name: 'Notes', items: [
          'Creative mode islands now persist between sessions',
          'Voice chat quality improved in large parties'
        ]},
        { name: 'Patches', items: [
          'Fixed players falling through the map on drop',
          'Fixed settings menu resetting keybinds',
          'Fixed audio cutting out during build fights'
        ]}
      ]
    },
    'v12.30': {
      title: 'Classified v12.30 Patch Notes',
      date: 'Mar 10, 2020',
      sections: [
        { name: 'Updates', items: [
          'New cosmetics added to the item shop pool',
          'Daily item shop rotation support enabled',
          'Lobby UI responsiveness improvements'
        ]},
        { name: 'Notes', items: [
          'Server maintenance windows now announced in-game',
          'Friend invites expire after 24 hours'
        ]},
        { name: 'Patches', items: [
          'Fixed friend list showing offline players as online',
          'Fixed party join requests being dropped',
          'Fixed a rare crash on the loading screen'
        ]}
      ]
    }
  };

  const patchModal = $('patchModal');
  const patchClose = $('patchClose');
  const patchTitle = $('patchTitle');
  const patchDate = $('patchDate');
  const patchSections = $('patchSections');

  if (patchModal && patchClose && patchTitle && patchDate && patchSections) {
    document.querySelectorAll('.pcard[data-version]').forEach(card => {
      card.addEventListener('click', (e) => {
        e.preventDefault();
        openPatch(card.dataset.version);
      });
    });
    patchClose.addEventListener('click', closePatch);
    patchModal.addEventListener('click', (e) => { if (e.target === patchModal) closePatch(); });
  }

  function openPatch(version) {
    const data = PATCH_DATA[version];
    if (!data) return;
    patchTitle.textContent = data.title;
    patchDate.textContent = data.date;
    patchSections.innerHTML = data.sections.map(s =>
      '<div class="patchmodal__section"><h4>' + s.name + '</h4><ul>' +
      s.items.map(i => '<li>' + i + '</li>').join('') +
      '</ul></div>'
    ).join('');
    patchModal.classList.add('is-open');
    patchModal.setAttribute('aria-hidden', 'false');
  }
  function closePatch() {
    patchModal.classList.remove('is-open');
    patchModal.setAttribute('aria-hidden', 'true');
  }

  /* ---------------- GLOBAL KEYS ---------------- */
  document.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight' && hero && slides.length) next(true);
    if (e.key === 'ArrowLeft' && hero && slides.length) prev(true);
    if (e.key === 'Escape') {
      if (platformOverlay) closePlatform();
      if (videoModal) closeVideo();
      if (patchModal) closePatch();
    }
  });
})();
