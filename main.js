/* =========================================================
   Profile Website — 인터랙션
   1) 스크롤 진입 리빌
   2) 섹션 스크롤스파이
   3) 커버를 지나면 내비 표시
   ========================================================= */
(() => {
  'use strict';

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- 0) 옵션 전환 ----------
     디자인 안을 코드에 함께 두고 data-* 로 갈아끼운다.
     고른 값은 localStorage 에 남아 새로고침해도 유지된다.
     전환 패널은 주소에 ?opt=1 을 붙였을 때만 뜬다. */
  const OPTIONS = {
    pop:   { label: '책 호버', choices: [['forward','정면으로'], ['up','위로']] },
    whale: { label: '고래',    choices: [['all','둘 다'], ['cover','표지만'], ['off','끄기']] },
  };

  const readOpt = (key) => {
    try { return localStorage.getItem('opt:' + key); } catch (e) { return null; }
  };
  const applyOpt = (key, value) => {
    document.documentElement.dataset[key] = value;
    try { localStorage.setItem('opt:' + key, value); } catch (e) { /* 사생활 보호 모드 등 */ }
  };

  // 저장된 선택을 먼저 반영한다 (없으면 html 에 박힌 기본값을 그대로 둔다)
  Object.keys(OPTIONS).forEach((key) => {
    const saved = readOpt(key);
    const valid = OPTIONS[key].choices.some(([v]) => v === saved);
    if (valid) document.documentElement.dataset[key] = saved;
  });

  if (new URLSearchParams(location.search).has('opt')) {
    const bar = document.createElement('div');
    bar.className = 'optbar';
    bar.innerHTML = '<h4>옵션</h4>';

    Object.entries(OPTIONS).forEach(([key, { label, choices }]) => {
      const row = document.createElement('div');
      row.className = 'optbar__row';
      row.innerHTML = `<span>${label}</span>`;

      choices.forEach(([value, text]) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.textContent = text;
        const sync = () => btn.setAttribute('aria-pressed', String(document.documentElement.dataset[key] === value));
        btn.addEventListener('click', () => {
          applyOpt(key, value);
          bar.querySelectorAll('button').forEach((b) => b.dispatchEvent(new Event('sync')));
        });
        btn.addEventListener('sync', sync);
        sync();
        row.appendChild(btn);
      });
      bar.appendChild(row);
    });
    document.body.appendChild(bar);
  }

  /* ---------- 0b) 표지 영상 ----------
     파일이 없거나 코덱이 안 맞으면 영상 레이어를 숨겨 배경만 남긴다.
     모션을 줄이는 설정이면 재생하지 않고 포스터만 보여준다. */
  const coverVideos = document.querySelectorAll('.cover__video');
  const coverVideo = document.querySelector('.cover__video--main') || document.querySelector('.cover__video');

  if (coverVideo) {
    const cover = coverVideo.closest('.cover');
    const reveal = () => cover.classList.add('is-playing');

    if (reduceMotion) {
      // 재생하지 않고 첫 프레임만 정지 화면으로 보여준다.
      // 포스터 파일이 없어도 되도록 영상 자체의 프레임을 쓴다.
      coverVideos.forEach((el) => { el.removeAttribute('autoplay'); el.pause(); });
      coverVideo.preload = 'auto';
      const showFrame = () => {
        try { coverVideo.currentTime = 0; } catch (e) { /* 아직 탐색 불가 */ }
        reveal();
      };
      if (coverVideo.readyState >= 2) showFrame();
      else coverVideo.addEventListener('loadeddata', showFrame, { once: true });
    } else {
      // autoplay 는 스크립트보다 먼저 시작될 수 있어 playing 이벤트를 놓친다.
      // 이미 재생 중이면 바로 드러낸다.
      if (!coverVideo.paused && coverVideo.readyState >= 2) reveal();
      coverVideo.addEventListener('playing', reveal, { once: true });
      coverVideo.addEventListener('loadeddata', () => { if (!coverVideo.paused) reveal(); }, { once: true });
      // 자동재생이 막히는 브라우저가 있어 한 번 더 시도한다
      coverVideos.forEach((el) => { if (el !== coverVideo) { const p = el.play(); if (p && p.catch) p.catch(() => {}); } });
      const tryPlay = coverVideo.play();
      if (tryPlay && typeof tryPlay.catch === 'function') {
        tryPlay.catch(() => {
          // 막혔으면 첫 프레임이라도 정지 화면으로 띄운다
          reveal();
        });
      }
    }

    // 주의: capture 로 받으면 <source> 하나가 실패한 것까지 잡혀
    // 정상 재생 중에도 숨겨버린다. 영상 자체가 못 읽힌 경우만 처리한다.
    coverVideo.addEventListener('error', () => {
      if (coverVideo.error || coverVideo.networkState === HTMLMediaElement.NETWORK_NO_SOURCE) {
        cover.classList.remove('is-playing');
      }
    });
  }

  /* ---------- 0) 수납장: 가로로 넘치면 힌트를 켠다 ---------- */
  const shelf = document.querySelector('.shelf');
  const shelfScroll = document.querySelector('.shelf__scroll');

  if (shelf && shelfScroll) {
    const syncOverflow = () => {
      const more = shelfScroll.scrollWidth - shelfScroll.clientWidth;
      // 끝까지 밀었으면 힌트를 끈다
      const atEnd = shelfScroll.scrollLeft >= more - 2;
      shelf.classList.toggle('shelf--overflow', more > 2 && !atEnd);
    };
    syncOverflow();
    shelfScroll.addEventListener('scroll', syncOverflow, { passive: true });
    window.addEventListener('resize', syncOverflow);
  }

  /* ---------- 1) 스크롤 리빌 ---------- */
  const revealTargets = document.querySelectorAll('.reveal');

  if (reduceMotion || !('IntersectionObserver' in window)) {
    revealTargets.forEach((el) => el.classList.add('is-in'));
  } else {
    const revealIO = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add('is-in');
          revealIO.unobserve(entry.target);
        });
      },
      { rootMargin: '0px 0px -12% 0px', threshold: 0.08 }
    );

    revealTargets.forEach((el, i) => {
      // 같은 그리드 안의 카드들이 순차적으로 올라오도록 약간의 지연을 준다
      const siblingIndex = [...(el.parentElement?.children ?? [])].indexOf(el);
      el.style.transitionDelay = `${Math.min(siblingIndex, 3) * 90}ms`;
      revealIO.observe(el);
    });
  }

  /* ---------- 2) 스크롤스파이 ---------- */
  const spy = document.querySelector('.spy');
  const spyLinks = [...document.querySelectorAll('.spy a')];
  const sections = spyLinks
    .map((link) => document.querySelector(link.getAttribute('href')))
    .filter(Boolean);

  const setActive = (id) => {
    spyLinks.forEach((link) => {
      link.classList.toggle('is-active', link.getAttribute('href') === `#${id}`);
    });
  };

  if (sections.length && 'IntersectionObserver' in window) {
    const visible = new Map();

    const spyIO = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          visible.set(entry.target.id, entry.isIntersecting ? entry.intersectionRatio : 0);
        });

        let topId = null;
        let topRatio = 0;
        visible.forEach((ratio, id) => {
          if (ratio > topRatio) {
            topRatio = ratio;
            topId = id;
          }
        });
        if (topId) setActive(topId);
      },
      { threshold: [0, 0.15, 0.4, 0.75] }
    );

    sections.forEach((section) => spyIO.observe(section));
  }

  /* ---------- 3) 커버를 지나면 내비 표시 ---------- */
  const cover = document.querySelector('.cover');

  if (spy && cover && 'IntersectionObserver' in window) {
    const coverIO = new IntersectionObserver(
      ([entry]) => spy.classList.toggle('is-on', !entry.isIntersecting),
      { threshold: 0.15 }
    );
    coverIO.observe(cover);
  } else if (spy) {
    spy.classList.add('is-on');
  }
})();
