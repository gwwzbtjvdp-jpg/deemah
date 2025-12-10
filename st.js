/* ===== st.js =====
   كل الوظائف التفاعلية: التنقّل، الثيم، الألوان، النجوم، LightTrail، الطقس الوهمي، عداد الزوار، reveal
   انسخي واحفظي الملف باسم st.js
*/

document.addEventListener("DOMContentLoaded", () => {

  /* ---------- عناصر أساسية ---------- */
  const pages = document.querySelectorAll(".page");
  const navBtns = document.querySelectorAll(".nav-btn");
  const cards = document.querySelectorAll(".card");
  const toTopBtn = document.getElementById("toTop");
  const visitorsCounter = document.getElementById("visitorsCounter");
  const weatherWidget = document.getElementById("weatherWidget");
  const mapPins = document.querySelectorAll(".map-pin");
  const menuToggle = document.getElementById("menu-toggle");
  const mainNavList = document.querySelector(".main-nav ul");
  const langAr = document.getElementById("langAr");
  const langEn = document.getElementById("langEn");
  const colorSelect = document.getElementById("colorSelect");
  const themeToggle = document.getElementById("themeToggle");

  /* ---------- Helper: إظهار صفحة ---------- */
  function showPage(id){
    pages.forEach(p => {
      if (p.id === id) {
        p.classList.add("active");
        // small delay to allow reveal animations inside
        setTimeout(()=> {
          observeRevealsIn(p);
          window.scrollTo({top:0, behavior:'smooth'});
        }, 80);
      } else {
        p.classList.remove("active");
      }
    });
    // set active nav
    navBtns.forEach(b => b.classList.toggle("active", b.dataset.target === id));
  }

  /* initial show hero */
  showPage('hero');

  /* attach nav buttons */
  navBtns.forEach(b => b.addEventListener('click', ()=> showPage(b.dataset.target)));
  cards.forEach(c => c.addEventListener('click', ()=> showPage(c.dataset.target)));

  /* mobile menu toggle */
  menuToggle?.addEventListener('click', () => {
    if (mainNavList.style.display === 'flex') {
      mainNavList.style.display = '';
    } else {
      mainNavList.style.display = 'flex';
      mainNavList.style.flexDirection = 'column';
      mainNavList.style.background = 'rgba(0,0,0,0.6)';
      mainNavList.style.padding = '8px';
      mainNavList.style.borderRadius = '10px';
    }
  });

  /* ---------- Smooth page transitions (fade) ---------- */
  // pages use CSS .page and .page.active; we simply toggle active with small fade handled by CSS

  /* ---------- Visitors fake counter (animated) ---------- */
  let visitors = Math.floor(120 + Math.random()*980); // baseline
  visitorsCounter.textContent = visitors;
  setInterval(()=> {
    visitors += Math.floor(Math.random()*3); // small increases
    visitorsCounter.textContent = visitors;
  }, 2500);

  /* ---------- Weather widget (غير حقيقي - وهمي) ----------
     نعرض قيم متغيرة لجعل القطعة تفاعلية */
  function updateFakeWeather(){
    const temps = [28,30,32,34,26,22,20];
    const desc = ["صافي ☀️","غائم جزئياً ⛅","غائم ☁️","عاصف 🌬️","ممطر 🌧️"];
    const t = temps[Math.floor(Math.random()*temps.length)];
    const d = desc[Math.floor(Math.random()*desc.length)];
    weatherWidget.querySelector('.w-temp').textContent = t + '°C';
    weatherWidget.querySelector('.w-desc').textContent = d;
    weatherWidget.querySelector('.w-city').textContent = 'الرياض';
  }
  updateFakeWeather();
  setInterval(updateFakeWeather, 9000);

  /* ---------- Map pins: فتح روابط Google Maps في نافذة جديدة ---------- */
  mapPins.forEach(pin => {
    pin.addEventListener('click', () => {
      const link = pin.dataset.link;
      if (link) window.open(link, '_blank', 'noopener');
    });
  });

  /* ---------- Language switch (عربي/EN) - شكل فقط للنصوص الأساسية ---------- */
  function setLanguage(lang){
    // toggle active class
    langAr.classList.toggle('active', lang==='ar');
    langEn.classList.toggle('active', lang==='en');

    // translate elements that have data-i18n-ar / data-i18n-en
    document.querySelectorAll('[data-i18n-ar]').forEach(el=>{
      const ar = el.dataset.i18nAr;
      const en = el.dataset.i18nEn;
      if (lang === 'ar') {
        el.textContent = el.dataset.i18nAr || ar || el.textContent;
      } else {
        el.textContent = el.dataset.i18nEn || en || window.i18n?.en?.welcome || el.textContent;
      }
    });

    // translate welcome/intro specially if present
    const welcomeEls = document.querySelectorAll('[data-i18n="welcome"]');
    // also update paragraphs with data-i18n-ar/data-i18n-en attributes
    document.querySelectorAll('[data-i18n-ar]').forEach(el=>{
      if(lang==='ar') el.textContent = el.dataset.i18nAr;
      else el.textContent = el.dataset.i18nEn || window.i18n?.en?.welcome || el.textContent;
    });

    // update static intro
    const intro = document.querySelector('[data-i18n-ar][data-i18n-en][data-i18n]') || null;
  }
  // Attach
  langAr?.addEventListener('click', ()=> setLanguage('ar'));
  langEn?.addEventListener('click', ()=> setLanguage('en'));

  // default
  setLanguage('ar');

  /* ---------- Color palette switch ---------- */
  colorSelect?.addEventListener('change', (e) => {
    const val = e.target.value || 'teal';
    document.body.dataset.color = val;
  });

  /* ---------- Theme toggle (light/dark) ---------- */
  themeToggle?.addEventListener('click', ()=> {
    document.body.classList.toggle('light-theme');
  });

  /* ---------- To-top button ---------- */
  window.addEventListener('scroll', () => {
    if (window.scrollY > 300) toTopBtn.style.display = 'block';
    else toTopBtn.style.display = 'none';
  });
  toTopBtn?.addEventListener('click', ()=> window.scrollTo({top:0, behavior:'smooth'}) );

  /* ---------- Reveal on scroll (IntersectionObserver) ---------- */
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, {threshold: 0.12});

  function observeRevealsIn(container){
    const items = container.querySelectorAll ? container.querySelectorAll('.reveal') : document.querySelectorAll('.reveal');
    items.forEach(i => revealObserver.observe(i));
  }
  // observe initial page
  observeRevealsIn(document);

  /* ---------- Light trail effect (دوائر تتبع الماوس) ---------- */
  (function lightTrail(){
    const trailLayer = document.getElementById('lightTrail');
    if(!trailLayer) return;
    const MAX = 18;
    let circles = [];

    function makeCircle(x,y,idx){
      const c = document.createElement('div');
      c.className = 'lt-circle';
      c.style.position = 'absolute';
      c.style.left = x + 'px';
      c.style.top = y + 'px';
      c.style.pointerEvents = 'none';
      const size = Math.max(6, 18 - idx);
      c.style.width = size + 'px';
      c.style.height = size + 'px';
      c.style.borderRadius = '50%';
      c.style.background = 'radial-gradient(circle at 30% 30%, rgba(255,255,255,0.9), rgba(255,255,255,0.2))';
      c.style.opacity = String(0.7 - idx*0.03);
      c.style.transition = 'transform 700ms linear, opacity 900ms linear';
      c.style.zIndex = 9;
      return c;
    }

    window.addEventListener('mousemove', (e) => {
      const x = e.clientX, y = e.clientY;
      // create a circle and append
      const c = makeCircle(x,y,0);
      trailLayer.appendChild(c);
      // move older circles, fade them
      const children = Array.from(trailLayer.children);
      children.forEach((el, i) => {
        const s = 1 - i*0.03;
        el.style.transform = `translate3d(${(i+1)*2}px, ${(i+1)*2}px, 0) scale(${1 - i*0.02})`;
        el.style.opacity = String(Math.max(0, 0.7 - i*0.04));
        if(i > MAX) {
          el.remove();
        }
      });
      // auto-remove after short time
      setTimeout(()=> { if(c.parentNode) c.remove(); }, 1200);
    });
  })();

  /* ---------- Canvas stars (خلفية نجوم متحركة بسيطة) ---------- */
  (function starsCanvas(){
    const canvas = document.getElementById('stars-canvas');
    if(!canvas) return;
    const ctx = canvas.getContext('2d');
    function resize(){ canvas.width = window.innerWidth; canvas.height = window.innerHeight; }
    resize();
    window.addEventListener('resize', resize);

    // create star field
    const stars = [];
    const STAR_COUNT = Math.round((window.innerWidth * window.innerHeight) / 50000);
    for(let i=0;i<STAR_COUNT;i++){
      stars.push({
        x: Math.random()*canvas.width,
        y: Math.random()*canvas.height,
        r: Math.random()*1.6 + 0.2,
        alpha: Math.random()*0.9 + 0.1,
        twinkle: Math.random()*0.02 + 0.005
      });
    }

    function draw(){
      ctx.clearRect(0,0,canvas.width,canvas.height);
      stars.forEach(s => {
        s.alpha += (Math.random()*s.twinkle - s.twinkle/2);
        if(s.alpha < 0.1) s.alpha = 0.1;
        if(s.alpha > 1) s.alpha = 1;
        ctx.beginPath();
        ctx.globalAlpha = s.alpha * 0.9;
        ctx.fillStyle = '#fff';
        ctx.arc(s.x, s.y, s.r, 0, Math.PI*2);
        ctx.fill();
      });
      requestAnimationFrame(draw);
    }
    draw();
  })();

  /* ---------- Smooth internal anchor scroll (if any) ---------- */
  document.querySelectorAll('a[href^="#"]').forEach(a=>{
    a.addEventListener('click', e => {
      e.preventDefault();
      const id = a.getAttribute('href').slice(1);
      const el = document.getElementById(id);
      if(el) el.scrollIntoView({behavior:'smooth'});
    });
  });

  /* ---------- Reveal on page switch (call once) ---------- */
  // observe initial active page reveals
  observeRevealsIn(document);

  /* ---------- small UI niceties ---------- */
  // clicking anywhere outside mobile menu closes it
  document.addEventListener('click', (e) => {
    if(!mainNavList) return;
    if(!mainNavList.contains(e.target) && !menuToggle.contains(e.target)) {
      mainNavList.style.display = '';
    }
  });

  /* ---------- Accessibility: trap focus for keyboard nav (basic) ---------- */
  // focus outline shown only when keyboard navigating
  function handleFirstTab(e) {
    if(e.key === 'Tab') {
      document.documentElement.classList.add('show-focus');
      window.removeEventListener('keydown', handleFirstTab);
    }
  }
  window.addEventListener('keydown', handleFirstTab);

  /* ---------- Page loaded - small animation for hero CTA ---------- */
  setTimeout(()=> {
    const heroBtn = document.querySelector('.hero-actions .btn-primary');
    if(heroBtn) heroBtn.animate([{transform:'translateY(0)'},{transform:'translateY(-6px)'},{transform:'translateY(0)'}], {duration:1500, iterations:2});
  }, 800);

});