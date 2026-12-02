// 热拉 the L 6.0 滚轮叙事、局部光晕与机械滚轮数字动效 (motion.js)
// ===== Vertical Odometer Number Reel (2014 / 2000 <-> 20 / 163) =====
let odometersReady = false;
function buildOdometers(currentLang) {
  document.querySelectorAll('.num-roll').forEach((el) => {
    const targetStr = String(el.getAttribute(currentLang === 'en' ? 'data-en' : 'data-zh') || el.textContent.trim());
    el.setAttribute('aria-label', targetStr);
    el.innerHTML = '';
    [...targetStr].forEach((ch, colIdx) => {
      const digit = parseInt(ch, 10);
      if (Number.isNaN(digit)) {
        const sym = document.createElement('span');
        sym.textContent = ch;
        el.appendChild(sym);
        return;
      }
      const col = document.createElement('span');
      col.className = 'odo-col';
      col.setAttribute('aria-hidden', 'true');
      const strip = document.createElement('span');
      strip.className = 'odo-strip';
      // Extra full cycles so every digit (including 0s in 2000 / 20) visibly spins vertically
      const cycles = colIdx === 0 ? 1 : 2;
      const targetIndex = cycles * 10 + digit;
      const totalItems = targetIndex + 1;
      for (let i = 0; i < totalItems; i++) {
        const cell = document.createElement('span');
        cell.textContent = String(i % 10);
        strip.appendChild(cell);
      }
      strip.dataset.targetIndex = String(targetIndex);
      strip.dataset.totalItems = String(totalItems);
      col.appendChild(strip);
      el.appendChild(col);
    });
  });
  odometersReady = true;
}

function resetOdometers() {
  if (!odometersReady || typeof gsap === 'undefined') return;
  document.querySelectorAll('.num-roll .odo-strip').forEach((strip) => {
    gsap.killTweensOf(strip);
    gsap.set(strip, { yPercent: 0 });
  });
}

function rollOdometers() {
  if (!odometersReady || typeof gsap === 'undefined') return;
  document.querySelectorAll('.num-roll').forEach((el, groupIdx) => {
    const strips = el.querySelectorAll('.odo-strip');
    gsap.fromTo(el,
      { scale: 0.92 },
      { scale: 1, duration: 0.95, delay: groupIdx * 0.14, ease: 'back.out(1.7)', overwrite: 'auto' }
    );
    strips.forEach((strip, colIdx) => {
      const targetIndex = Number(strip.dataset.targetIndex) || 0;
      const totalItems = Number(strip.dataset.totalItems) || 1;
      const targetYPercent = -(targetIndex / totalItems) * 100;
      gsap.fromTo(strip,
        { yPercent: 0 },
        {
          yPercent: targetYPercent,
          duration: 1.75 + colIdx * 0.18,
          delay: groupIdx * 0.14 + colIdx * 0.05,
          ease: 'expo.out',
          overwrite: 'auto'
        }
      );
    });
  });
}

function openQr() { document.getElementById('qrPopover').classList.add('open'); }
function closeQr() { document.getElementById('qrPopover').classList.remove('open'); }

let incognitoDemoTimer = null;
let verifyDemoTimer = null;
let chatDemoTimer = null;
let reportDemoTimer = null;

function setIncognitoDemoState(isOn) {
  const pill = document.getElementById('incognitoDemoPill');
  const toast = document.getElementById('incognitoDemoToast');
  if (!pill) return;
  pill.classList.toggle('is-on', isOn);
  pill.setAttribute('aria-pressed', isOn ? 'true' : 'false');
  if (toast) toast.classList.toggle('show', isOn);
}

function toggleIncognitoDemo() {
  const pill = document.getElementById('incognitoDemoPill');
  if (!pill) return;
  setIncognitoDemoState(!pill.classList.contains('is-on'));
}

function scrollSafetyRail(dir) {
  const rail = document.getElementById('safetyRail');
  if (!rail) return;
  rail.scrollBy({ left: dir * 406, behavior: 'smooth' });
}

function toggleVerifyDemo() {
  const card = document.getElementById('verifyDemoCard');
  if (!card) return;
  card.classList.toggle('is-verified');
}

function initSafetyMicroDemos() {
  const cards = document.querySelectorAll('.safety-item-card');
  if (!cards.length) return;

  // 1. Verification Card: hover to light up verified badge
  const verifyCard = document.getElementById('verifyDemoCard');
  if (verifyCard) {
    const parent = verifyCard.closest('.safety-item-card');
    if (parent) {
      parent.addEventListener('mouseenter', () => verifyCard.classList.add('is-verified'));
      parent.addEventListener('mouseleave', () => verifyCard.classList.remove('is-verified'));
    }
  }

  // 2. Incognito Card: hover to slide switch ON & collapse into 隐身访问中
  const incogPill = document.getElementById('incognitoDemoPill');
  if (incogPill) {
    const parent = incogPill.closest('.safety-item-card');
    if (parent) {
      parent.addEventListener('mouseenter', () => setIncognitoDemoState(true));
      parent.addEventListener('mouseleave', () => setIncognitoDemoState(false));
    }
  }

  // 3. Live Support Chat Card: static at rest, hover to show typing -> reply
  const chatTyping = document.getElementById('chatDemoTyping');
  const chatReply = document.getElementById('chatDemoReply');
  if (chatTyping && chatReply) {
    chatTyping.classList.add('hidden');
    chatReply.classList.remove('show');
    const parent = chatReply.closest('.safety-item-card');
    let replyTimeout = null;
    if (parent) {
      parent.addEventListener('mouseenter', () => {
        clearTimeout(replyTimeout);
        chatReply.classList.remove('show');
        chatTyping.classList.remove('hidden');
        replyTimeout = setTimeout(() => {
          chatTyping.classList.add('hidden');
          chatReply.classList.add('show');
        }, 650);
      });
      parent.addEventListener('mouseleave', () => {
        clearTimeout(replyTimeout);
        chatTyping.classList.add('hidden');
        chatReply.classList.remove('show');
      });
    }
  }

  // 4. Report 24h Card: static at rest, hover to advance SLA step
  const reportCard = document.getElementById('reportDemoCard');
  if (reportCard) {
    const steps = reportCard.querySelectorAll('.safe-timeline-step');
    const applySteps = (idx) => {
      steps.forEach((el, i) => {
        el.classList.toggle('done', i < idx);
        el.classList.toggle('active', i === idx);
      });
    };
    applySteps(0);
    const parent = reportCard.closest('.safety-item-card');
    let stepTimer = null;
    if (parent) {
      parent.addEventListener('mouseenter', () => {
        clearTimeout(stepTimer);
        applySteps(1);
        stepTimer = setTimeout(() => applySteps(2), 700);
      });
      parent.addEventListener('mouseleave', () => {
        clearTimeout(stepTimer);
        applySteps(0);
      });
    }
  }
}

document.addEventListener('DOMContentLoaded', initSafetyMicroDemos);

function selectSafetyTab(idx) {
  document.querySelectorAll('.safety-tab-item').forEach((btn, i) => {
    const active = i === idx;
    btn.classList.toggle('active', active);
    btn.setAttribute('aria-selected', active ? 'true' : 'false');
  });
  document.querySelectorAll('.safety-scene').forEach((panel, i) => {
    panel.classList.toggle('active', i === idx);
  });
}

// Spark-style single-open thick-ring card accordion
function toggleFaq(btn) {
  const card = btn.closest('.spark-faq-card');
  if (!card) return;
  const isOpen = card.classList.contains('open');
  document.querySelectorAll('.spark-faq-card').forEach((item) => {
    item.classList.remove('open');
    item.querySelector('.spark-faq-trigger')?.setAttribute('aria-expanded', 'false');
  });
  if (!isOpen) {
    card.classList.add('open');
    btn.setAttribute('aria-expanded', 'true');
  }
}

let lenisInstance = null;
let pinTrigger = null;

function smoothGo(selector, e) {
  if (e) e.preventDefault();
  if (lenisInstance) lenisInstance.scrollTo(selector, { duration: 1.15 });
  else document.querySelector(selector)?.scrollIntoView({ behavior: 'smooth' });
}

function scrollToBeat(idx, e) {
  if (e) e.preventDefault();
  if (!pinTrigger) return smoothGo('#features');
  const targets = [0.06, 0.36, 0.66, 0.94];
  const y = pinTrigger.start + (pinTrigger.end - pinTrigger.start) * targets[idx];
  if (lenisInstance) lenisInstance.scrollTo(y, { duration: 1.15 });
  else window.scrollTo({ top: y, behavior: 'smooth' });
}

window.addEventListener('DOMContentLoaded', () => {
  // Preload English 6.0 UI screens in idle time so EN toggle swaps instantaneously
  const preloadEnAssets = () => {
    [
      './assets/ui-nearby-en.png',
      './assets/ui-feed-en.png',
      './assets/ui-dating-home-en.png',
      './assets/ui-profile-dark-en.png',
      './assets/ui-mood-en.png'
    ].forEach((src) => { const img = new Image(); img.src = src; });
  };
  if ('requestIdleCallback' in window) requestIdleCallback(preloadEnAssets);
  else setTimeout(preloadEnAssets, 600);

  if (typeof gsap === 'undefined' || typeof ScrollTrigger === 'undefined') return;
  gsap.registerPlugin(ScrollTrigger);
  buildOdometers(lang);

  // Respect prefers-reduced-motion: settle all digits & cards immediately without scroll-jacking
  if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    document.querySelectorAll('.num-roll .odo-strip').forEach((strip) => {
      const targetIndex = Number(strip.dataset.targetIndex) || 0;
      const totalItems = Number(strip.dataset.totalItems) || 1;
      gsap.set(strip, { yPercent: -(targetIndex / totalItems) * 100 });
    });
    ScrollTrigger.create({
      trigger: '#lightBandTop',
      endTrigger: '#lightBandBottom',
      start: 'top 76px',
      end: 'bottom 76px',
      onEnter: () => document.body.classList.add('on-light'),
      onLeave: () => document.body.classList.remove('on-light'),
      onEnterBack: () => document.body.classList.add('on-light'),
      onLeaveBack: () => document.body.classList.remove('on-light')
    });
    return;
  }

  resetOdometers();

  // 1. Lenis Smooth Inertia Scroll
  if (typeof Lenis !== 'undefined') {
    lenisInstance = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      wheelMultiplier: 0.9
    });
    lenisInstance.on('scroll', ScrollTrigger.update);
    gsap.ticker.add((time) => { lenisInstance.raf(time * 1000); });
    gsap.ticker.lagSmoothing(0);
  }

  // 2. Hero Entrance (animates #heroMediaWrap so zero transform conflict with #heroBg scroll scrub!)
  const introTl = gsap.timeline({ defaults: { ease: 'power3.out' } });
  introTl
    .fromTo('#heroMediaWrap', { scale: 1.08 }, { scale: 1.0, duration: 1.7, ease: 'power2.out' }, 0)
    .fromTo('.hero-title .line-inner',
      { yPercent: 110, opacity: 0, filter: 'blur(8px)' },
      { yPercent: 0, opacity: 1, filter: 'blur(0px)', duration: 1.05, stagger: 0.14 },
      0.18
    )
    .fromTo('#heroSub', { y: 24, opacity: 0 }, { y: 0, opacity: 1, duration: 0.9 }, 0.48)
    .fromTo('#heroCta', { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.85 }, 0.62)
    .fromTo('#scrollCue', { opacity: 0 }, { opacity: 1, duration: 0.8 }, 0.9);

  // 3. Silky Sticky Hero -> White Curtain Transition (Zero Black Screen, Warm Sunlit Mist + Gentle Drift)
  gsap.fromTo('#heroBg',
    { yPercent: 0, scale: 1.0 },
    {
      yPercent: -5,
      scale: 1.06,
      ease: 'none',
      scrollTrigger: {
        trigger: '#lightBandTop',
        start: 'top bottom',
        end: 'top top',
        scrub: 0.55
      }
    }
  );
  gsap.fromTo('#heroVeil',
    { opacity: 0 },
    {
      opacity: 1,
      ease: 'none',
      scrollTrigger: {
        trigger: '#lightBandTop',
        start: 'top 85%',
        end: 'top top',
        scrub: 0.55
      }
    }
  );
  gsap.fromTo('#heroContent',
    { y: 0, opacity: 1 },
    {
      y: -56,
      opacity: 0,
      ease: 'none',
      scrollTrigger: {
        trigger: '#lightBandTop',
        start: 'top 96%',
        end: 'top 30%',
        scrub: 0.55
      }
    }
  );
  gsap.to('#scrollCue', {
    opacity: 0,
    ease: 'none',
    scrollTrigger: {
      trigger: '#lightBandTop',
      start: 'top bottom',
      end: 'top 82%',
      scrub: true
    }
  });

  // 4. Pre-Pin Smooth Camera Zoom-In (Silky Hero -> Phone Lock Transition)
  // Note: animate .left-slot on pre-pin so #copy-0 has zero tween conflict with storyTl!
  gsap.set('#copy-0', { opacity: 1, y: 0 });
  gsap.set(['#copy-1', '#copy-2', '#copy-3'], { opacity: 0, y: 32 });
  gsap.fromTo('#phoneChassis',
    { scale: 0.86, y: 36 },
    {
      scale: 1,
      y: 0,
      ease: 'none',
      scrollTrigger: {
        trigger: '#lightBandTop',
        start: 'top bottom',
        end: 'top top',
        scrub: 0.6
      }
    }
  );
  gsap.fromTo('#phoneAuraWrap',
    { scale: 0.8, opacity: 0.45, y: 36 },
    {
      scale: 1,
      opacity: 1,
      y: 0,
      ease: 'none',
      scrollTrigger: {
        trigger: '#lightBandTop',
        start: 'top bottom',
        end: 'top top',
        scrub: 0.6
      }
    }
  );
  gsap.fromTo('.left-slot',
    { opacity: 0, y: 36 },
    {
      opacity: 1,
      y: 0,
      ease: 'none',
      scrollTrigger: {
        trigger: '#lightBandTop',
        start: 'top 62%',
        end: 'top top',
        scrub: 0.75
      }
    }
  );

  // Beat 0 (Nearby) Scroll-Linked Silky Entrance (cards lift smoothly out of their exact slots as you scroll in)
  const isNarrow = window.innerWidth <= 960;
  const nearbyEnterTl = gsap.timeline({
    scrollTrigger: {
      trigger: '#lightBandTop',
      start: 'top 58%',
      end: 'top top',
      scrub: 0.75
    }
  });
  nearbyEnterTl
    .fromTo('#fx-beat-0 .fx-slot-hole',
      { opacity: 0 },
      { opacity: 1, duration: 0.25, ease: 'none' },
      0.08
    )
    .fromTo('#fx-beat-0 .card-a',
      { x: 0, y: 0, scale: 1, rotate: 0, opacity: 0 },
      {
        x: isNarrow ? -22 : -66,
        y: isNarrow ? -12 : -28,
        scale: isNarrow ? 1.2 : 1.42,
        rotate: isNarrow ? -5.5 : -9.5,
        opacity: 1,
        duration: 0.85,
        ease: 'power3.out'
      },
      0.05
    )
    .fromTo('#fx-beat-0 .card-b',
      { x: 0, y: 0, scale: 1, rotate: 0, opacity: 0 },
      {
        x: isNarrow ? 22 : 68,
        y: isNarrow ? 8 : 12,
        scale: isNarrow ? 1.2 : 1.42,
        rotate: isNarrow ? 5.5 : 9.5,
        opacity: 1,
        duration: 0.85,
        ease: 'power3.out'
      },
      0.16
    );

  // 5. Pinned 6.0 iPhone 4-Beat Scroll Choreography + Distinct Localized Per-Beat Phone Gradients
  const dots = document.querySelectorAll('.rail-dot');
  const fxBeats = document.querySelectorAll('.fx-beat');
  const storyTl = gsap.timeline({
    scrollTrigger: {
      trigger: '#pinStage',
      start: 'top top',
      end: '+=3200',
      pin: true,
      scrub: 0.85,
      anticipatePin: 1,
      onUpdate: (self) => {
        const p = self.progress;
        const activeIdx = p < 0.24 ? 0 : p < 0.54 ? 1 : p < 0.82 ? 2 : 3;
        dots.forEach((d, i) => d.classList.toggle('active', i === activeIdx));
        fxBeats.forEach((fx, i) => {
          if (i !== 0) fx.classList.toggle('active', i === activeIdx);
        });
      }
    }
  });
  pinTrigger = storyTl.scrollTrigger;

  // 0 (Cyan/Mint) -> 1 (Warm Coral/Peach)
  storyTl
    .to('#fx-beat-0 .card-a', { x: 0, y: 0, scale: 0.96, rotate: 0, opacity: 0, duration: 0.48, ease: 'power2.inOut' }, 0.45)
    .to('#fx-beat-0 .card-b', { x: 0, y: 0, scale: 0.96, rotate: 0, opacity: 0, duration: 0.48, ease: 'power2.inOut' }, 0.48)
    .to('#fx-beat-0 .fx-slot-hole', { opacity: 0, duration: 0.35, ease: 'power2.inOut' }, 0.55)
    .to('#copy-0', { opacity: 0, y: -32, duration: 0.5, ease: 'power2.inOut' }, 0.65)
    .to('#screen-0', { opacity: 0, scale: 0.98, duration: 0.6, ease: 'power2.inOut' }, 0.7)
    .to('#aura-0', { opacity: 0, scale: 0.92, duration: 0.65, ease: 'power2.inOut' }, 0.7)
    .fromTo('#aura-1', { opacity: 0, scale: 0.9, rotate: -8 }, { opacity: 1, scale: 1.04, rotate: 0, duration: 0.65, ease: 'power2.out' }, 0.72)
    .to('#screen-1', { opacity: 1, scale: 1, duration: 0.6, ease: 'power2.out' }, 0.74)
    .to('#copy-1', { opacity: 1, y: 0, duration: 0.55, ease: 'power2.out' }, 0.88);

  // 1 (Warm Coral/Peach) -> 2 (Lavender/Lemon/Mint)
  storyTl
    .to('#copy-1', { opacity: 0, y: -32, duration: 0.5, ease: 'power2.inOut' }, 1.8)
    .to('#screen-1', { opacity: 0, scale: 0.98, duration: 0.6, ease: 'power2.inOut' }, 1.85)
    .to('#aura-1', { opacity: 0, scale: 0.92, duration: 0.65, ease: 'power2.inOut' }, 1.85)
    .fromTo('#aura-2', { opacity: 0, scale: 0.9, rotate: 8 }, { opacity: 1, scale: 1.04, rotate: 0, duration: 0.65, ease: 'power2.out' }, 1.87)
    .to('#screen-2', { opacity: 1, scale: 1, duration: 0.6, ease: 'power2.out' }, 1.89)
    .to('#copy-2', { opacity: 1, y: 0, duration: 0.55, ease: 'power2.out' }, 2.03);

  // 2 (Lavender/Lemon/Mint) -> 3 (Nocturnal Indigo/Teal)
  storyTl
    .to('#copy-2', { opacity: 0, y: -32, duration: 0.5, ease: 'power2.inOut' }, 2.95)
    .to('#screen-2', { opacity: 0, scale: 0.98, duration: 0.6, ease: 'power2.inOut' }, 3.0)
    .to('#aura-2', { opacity: 0, scale: 0.92, duration: 0.65, ease: 'power2.inOut' }, 3.0)
    .fromTo('#aura-3', { opacity: 0, scale: 0.9, rotate: -6 }, { opacity: 1, scale: 1.08, rotate: 0, duration: 0.65, ease: 'power2.out' }, 3.02)
    .to('#screen-3', { opacity: 1, scale: 1, duration: 0.6, ease: 'power2.out' }, 3.04)
    .to('#copy-3', { opacity: 1, y: 0, duration: 0.55, ease: 'power2.out' }, 3.18)
    .to({}, { duration: 0.55 });

  // 6. Option A: 3-Line Centered Typography + Mechanical Odometer Roll + Punchy Staggered Spring Collage Entrance
  const aboutTl = gsap.timeline({
    scrollTrigger: {
      trigger: '#aboutHeadline',
      start: 'top 76%',
      once: true
    }
  });
  aboutTl
    .fromTo('#aboutHeadline .hl-line',
      { y: 32, opacity: 0, filter: 'blur(5px)' },
      { y: 0, opacity: 1, filter: 'blur(0px)', duration: 0.65, stagger: 0.10, ease: 'power3.out' }
    )
    .fromTo('.inline-chip-anim',
      { scale: 0.45, opacity: 0, rotate: -14 },
      {
        scale: 1,
        opacity: 1,
        rotate: (i) => [-6, 0, 3][i] || 0,
        duration: 0.85,
        stagger: 0.12,
        ease: 'back.out(1.7)'
      },
      0.18
    );

  // Vertical Odometer Roll-Up (2014 / 2000 <-> 20 / 163) — triggers cleanly in active reading zone & replays on re-entry
  ScrollTrigger.create({
    trigger: '#aboutHeadline',
    start: 'top 70%',
    end: 'bottom 10%',
    onEnter: () => rollOdometers(),
    onEnterBack: () => rollOdometers(),
    onLeave: () => resetOdometers(),
    onLeaveBack: () => resetOdometers()
  });

  // Subtle scroll-scrub micro-drift on the inline visual chips
  gsap.to('.inline-badge-smile', {
    rotate: 8, ease: 'none',
    scrollTrigger: { trigger: '#about', start: 'top bottom', end: 'bottom top', scrub: 0.8 }
  });
  gsap.to('.inline-loc-chip', {
    x: 10, rotate: -2, ease: 'none',
    scrollTrigger: { trigger: '#about', start: 'top bottom', end: 'bottom top', scrub: 0.8 }
  });

  // Staggered Tilted Collage: Crisp Spring Pop-In Entrance + Inner Photo Parallax + Smooth Straighten Hover
  const polaroids = gsap.utils.toArray('#collageRow .polaroid');
  gsap.set(polaroids, { opacity: 0, y: 95, scale: 0.86, rotate: (i) => [-10, 9, -8, 10][i] });

  ScrollTrigger.create({
    trigger: '#collageRow',
    start: 'top 84%',
    once: true,
    onEnter: () => {
      polaroids.forEach((card, i) => {
        const targetRot = parseFloat(card.dataset.tilt) || 0;
        const targetY = parseFloat(card.dataset.y) || 0;
        gsap.to(card, {
          opacity: 1,
          y: targetY,
          scale: 1,
          rotate: targetRot,
          duration: 0.95,
          delay: i * 0.12,
          ease: 'back.out(1.35)'
        });
      });
    }
  });

  polaroids.forEach((card) => {
    const targetRot = parseFloat(card.dataset.tilt) || 0;
    const targetY = parseFloat(card.dataset.y) || 0;

    // Inner film-like vertical parallax inside each polaroid frame
    const imgWrap = card.querySelector('.polaroid-img-wrap');
    if (imgWrap) {
      gsap.fromTo(imgWrap,
        { yPercent: -6 },
        {
          yPercent: 6,
          ease: 'none',
          scrollTrigger: { trigger: '#collageRow', start: 'top bottom', end: 'bottom top', scrub: true }
        }
      );
    }

    // Smooth tactile straighten-and-lift on hover
    card.addEventListener('mouseenter', () => {
      gsap.to(card, { rotate: 0, y: targetY - 14, scale: 1.04, duration: 0.42, ease: 'power3.out', overwrite: 'auto' });
    });
    card.addEventListener('mouseleave', () => {
      gsap.to(card, { rotate: targetRot, y: targetY, scale: 1, duration: 0.5, ease: 'power3.out', overwrite: 'auto' });
    });
  });

  // 6b. Multi-Card Asymmetric Safety Bento Entrance
  gsap.fromTo('#safetyBentoGrid .safety-card',
    { y: 36, opacity: 0 },
    {
      y: 0,
      opacity: 1,
      duration: 0.75,
      stagger: 0.1,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: '#safetyBentoGrid',
        start: 'top 84%',
        once: true
      }
    }
  );

  // 7. Closing Footer Parallax
  gsap.fromTo('#closingBg',
    { yPercent: -8, scale: 1.08 },
    {
      yPercent: 4, scale: 1.0, ease: 'none',
      scrollTrigger: { trigger: '#footer', start: 'top bottom', end: 'bottom bottom', scrub: true }
    }
  );

  // 8. Auto Nav Contrast (registered AFTER #pinStage pin spacer so #lightBandBottom end offset is 100% accurate!)
  ScrollTrigger.create({
    trigger: '#lightBandTop',
    endTrigger: '#lightBandBottom',
    start: 'top 76px',
    end: 'bottom 76px',
    onEnter: () => document.body.classList.add('on-light'),
    onLeave: () => document.body.classList.remove('on-light'),
    onEnterBack: () => document.body.classList.add('on-light'),
    onLeaveBack: () => document.body.classList.remove('on-light')
  });
});
