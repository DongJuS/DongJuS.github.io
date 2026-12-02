/* =========================================================
   Profile Website — 인터랙션
   1) 스크롤 진입 리빌
   2) 섹션 스크롤스파이
   3) 커버를 지나면 내비 표시
   ========================================================= */
(() => {
  'use strict';

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- 0) 커버 그래프: 선 길이를 재서 일정한 속도로 그린다 ---------- */
  const graph = document.querySelector('.cover__graph');

  document.querySelectorAll('.cover__graph .edge').forEach((edge) => {
    // 길이를 모르면 CSS 기본값(600)으로 그려져 선마다 속도가 달라진다
    const len = Math.ceil(edge.getTotalLength());
    edge.style.setProperty('--len', len);
  });

  // 노드와 라벨이 모두 들어가는 영역. 화면 비율에 맞춰 이 영역을 넓혀
  // viewBox 를 다시 잡으면, 어떤 비율에서도 10개 노드가 잘리지 않는다.
  const GRAPH_BOX = { x: 120, y: 60, w: 1360, h: 620 };

  const fitGraph = () => {
    if (!graph) return;
    const rect = graph.getBoundingClientRect();
    if (!rect.width || !rect.height) return;

    const screen = rect.width / rect.height;
    let { x, y, w, h } = GRAPH_BOX;

    if (screen > w / h) {
      const grown = h * screen;      // 화면이 더 납작하면 가로를 넓힌다
      x -= (grown - w) / 2;
      w = grown;
    } else {
      // 화면이 길쭉하면 세로를 넓히는데, 그대로 두면 세로로 긴 휴대폰에서
      // 그래프가 가운데 얇은 띠처럼 눌려 라벨을 읽을 수 없다.
      // 확대 한도를 두고, 그 이상은 좌우를 잘라 가까이 보여준다.
      const grown = Math.min(w / screen, h * 1.6);
      y -= (grown - h) / 2;
      h = grown;

      const need = h * screen;
      if (need < w) {
        x += (w - need) / 2;
        w = need;
      }
    }
    graph.setAttribute('viewBox', `${x} ${y} ${w} ${h}`);
  };

  fitGraph();

  let fitTimer;
  window.addEventListener('resize', () => {
    clearTimeout(fitTimer);
    fitTimer = setTimeout(fitGraph, 120);
  });

  if (reduceMotion) {
    // 신호가 흐르는 연출은 끄고, 그래프는 완성된 상태로 둔다
    document.querySelectorAll('.cover__graph .pulse').forEach((el) => el.remove());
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
