import { clamp, spring, pull } from "./core.js";

/* ---- tilt: <div data-tilt="8"> leans toward the pointer. data-float="6" makes it hover. */
export function tilt(P, el) {
  const a = +(el.dataset.tilt || 0), f = +(el.dataset.float || 0), x = spring(), y = spring(), ph = Math.random() * 6;
  return { name: "tilt", el, step(T, dt) { if (P.calm || !P.near(el, 0)) return; const r = P.rect(el), dx = clamp((P.pointer.x - r.left - r.width / 2) / (r.width * 0.9), -1, 1), dy = clamp((P.pointer.y - r.top - r.height / 2) / (r.height * 0.9), -1, 1), near = P.pointer.seen && Math.abs(dx) < 1 && Math.abs(dy) < 1; pull(x, near ? dx : 0, 60, 0.7, dt); pull(y, near ? dy : 0, 60, 0.7, dt); el.style.transform = `perspective(1200px) translate3d(0,${(Math.sin(T * 1.2 + ph) * f).toFixed(2)}px,0) rotateX(${(-y.x * a + Math.sin(T * 0.7 + ph) * f * 0.1).toFixed(2)}deg) rotateY(${(x.x * a + Math.cos(T * 0.6 + ph) * f * 0.12).toFixed(2)}deg)`; } };
}
