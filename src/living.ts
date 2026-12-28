import { createTrail } from './trail';
import { useEffect, useRef } from 'react';

type Page = {
  add(part: { step(): void }): void;
  destroy(): void;
};

declare global {
  interface Window {
    Living?: { mount(root: HTMLElement, options: { glide: number }): Page };
  }
}

export function useLivingPage() {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const root = ref.current!;
    let cancelled = false;
    const listeners = new AbortController();
    const scenes = Array.from(root.querySelectorAll<HTMLElement>('.scene'));
    // The intro and Skills share the bench. Project one is the first stop on foot.
    const bench = scenes.findIndex(scene => scene.id === 'skills');
    const trailPosition = (scene: number) => Math.max(0, scene - bench);
    const trail = createTrail(root.querySelector<HTMLCanvasElement>('.trail')!, trailPosition(scenes.length - 1));
    let page: Page | undefined;
    queueMicrotask(() => {
      if (cancelled) return;
      if (location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView({ behavior: 'instant' });
      const calm = matchMedia('(prefers-reduced-motion: reduce)');
      const heading = root.querySelector('h1')!;
      const frame = new Event('living:frame');
      const sky = root.querySelector<HTMLElement>('.dusk')!;
      function setSky(progress: number) {
        sky.style.setProperty('--sunset', String(Math.min(1, progress / 1.6)));
        sky.style.setProperty('--night', String(Math.max(0, Math.min(1, (progress - 1.6) / 6.4))));
      }
      if (!window.Living || calm.matches) {
        const showStop = () => {
          let i = scenes.length - 1;
          while (i > 0 && scenes[i].offsetTop > window.scrollY + innerHeight / 2) i--;
          setSky(trailPosition(i));
          trail.draw(trailPosition(i), true);
        };
        const options = { signal: listeners.signal };
        window.addEventListener('scroll', showStop, options);
        root.addEventListener('click', () => requestAnimationFrame(showStop), options);
        showStop();
        return;
      }
      let previous = -1;
      let progress = 0;
      page = window.Living.mount(root, { glide: 11 });
      page.add({
        step() {
          heading.dispatchEvent(frame);
          const y = window.scrollY;
          let index = scenes.length - 1;
          while (index > 0 && scenes[index].offsetTop > y + 1) index--;
          const scene = scenes[Math.max(0,index)];
          const position = Math.min(scenes.length - 1, Math.max(0, index + (y - scene.offsetTop) / scene.offsetHeight));
          progress += (position - progress) * .18;
          if (Math.abs(progress - position) < .001) progress = position;
          trail.draw(trailPosition(progress));
          if (previous === progress) return;
          previous = progress;
          setSky(trailPosition(progress));
          for (const scene of scenes) {
            const rect = scene.getBoundingClientRect();
            const distance = Math.max(0, rect.top, innerHeight - rect.bottom) / innerHeight;
            scene.style.setProperty('--away', String(Math.min(1, distance)));
          }
        },
      });
    });
    return () => {
      cancelled = true;
      listeners.abort();
      trail.destroy();
      page?.destroy();
    };
  }, []);
  return ref;
}
