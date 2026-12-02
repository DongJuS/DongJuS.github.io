/* =========================================================
   Profile Website — 인터랙션
   1) 스크롤 진입 리빌
   2) 섹션 스크롤스파이
   3) 커버를 지나면 내비 표시
   ========================================================= */
(() => {
  'use strict';

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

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
