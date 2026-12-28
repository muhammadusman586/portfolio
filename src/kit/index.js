// Living Page 1.0, trimmed to the parts used in this portfolio.
import { createPage } from './core.js';
import { tilt } from './scenes.js';

export function mount(root, letters) {
  const page = createPage(root);
  root.__livingPage = page;
  for (const el of page.all('[data-tilt]')) page.add(tilt(page, el));
  if (!page.calm) {
    page.add(letters);
    for (const el of page.all('[data-print]')) {
      let last;
      page.add({
        step() {
          if (!page.near(el, 0.15)) return;
          const lift = Math.max(0, 1 - page.progress(el) * 2).toFixed(3);
          if (last !== lift) el.style.setProperty('--lift', lift);
          last = lift;
        },
      });
    }
    page.start();
  }
  return () => {
    page.destroy();
    delete root.__livingPage;
  };
}
