import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "./style.css";

gsap.registerPlugin(ScrollTrigger);

const clamp = (value, min = 0, max = 1) => Math.min(max, Math.max(min, value));

const linear = (value) => value;
const easeOutExpo = (value) =>
  value >= 1 ? 1 : 1 - Math.pow(2, -10 * value);
const easeInOutCubic = (value) =>
  value < 0.5
    ? 4 * value * value * value
    : 1 - Math.pow(-2 * value + 2, 3) / 2;
const easeInOutQuart = (value) =>
  value < 0.5
    ? 8 * value * value * value * value
    : 1 - Math.pow(-2 * value + 2, 4) / 2;

/**
 * 每一层都是一组关键帧。渲染时只根据滚动进度 p 插值，
 * 不播放任何独立时间线，所以停止即停止、反向即倒放。
 *
 * x / y 使用视口单位，r 为角度，s 为缩放，o 为透明度。
 * ease 描述“从上一帧到本帧”的缓动。
 */
const scenes = {
  stool: [
    { p: 0, x: 0, y: 6, r: 0, s: 1, o: 1 },
    { p: 0.06, x: 2, y: 4, r: -4, s: 1.03, o: 1, ease: easeInOutCubic },
    { p: 0.19, x: 9, y: 0, r: -18, s: 1.22, o: 1, ease: easeInOutCubic },
    { p: 0.34, x: 19, y: 8, r: 32, s: 1.48, o: 1, ease: easeInOutCubic },
    { p: 0.52, x: 12, y: -8, r: 68, s: 1.86, o: 1, ease: easeInOutQuart },
    { p: 0.7, x: 25, y: 10, r: 108, s: 2.25, o: 1, ease: easeInOutCubic },
    { p: 0.86, x: 32, y: 18, r: 144, s: 2.65, o: 1, ease: easeInOutCubic },
    { p: 1, x: 40, y: 25, r: 178, s: 3.05, o: 1, ease: easeInOutQuart },
  ],

  zo: [
    { p: 0, x: -128, y: 38, r: -26, s: 1.45, o: 0 },
    { p: 0.06, x: -128, y: 38, r: -26, s: 1.45, o: 0 },
    { p: 0.12, x: -42, y: 14, r: -12, s: 1.2, o: 1, ease: easeOutExpo },
    { p: 0.2, x: -2, y: 0, r: -2, s: 1.02, o: 1, ease: easeOutExpo },
    { p: 0.38, x: -2, y: 0, r: 0, s: 1, o: 1, ease: linear },
    { p: 0.58, x: -18, y: -8, r: 13, s: 1.24, o: 1, ease: easeInOutCubic },
    { p: 0.8, x: -52, y: -20, r: 36, s: 1.7, o: 1, ease: easeInOutCubic },
    { p: 1, x: -88, y: -34, r: 58, s: 2.2, o: 1, ease: easeInOutQuart },
  ],

  di: [
    { p: 0, x: 132, y: -34, r: 24, s: 1.3, o: 0 },
    { p: 0.16, x: 132, y: -34, r: 24, s: 1.3, o: 0 },
    { p: 0.23, x: 40, y: -11, r: 10, s: 1.15, o: 1, ease: easeOutExpo },
    { p: 0.31, x: 0, y: 0, r: 1, s: 1.01, o: 1, ease: easeOutExpo },
    { p: 0.48, x: 0, y: 0, r: 0, s: 1, o: 1, ease: linear },
    { p: 0.66, x: 14, y: 10, r: -16, s: 1.28, o: 1, ease: easeInOutCubic },
    { p: 0.85, x: 40, y: 26, r: -32, s: 1.65, o: 1, ease: easeInOutCubic },
    { p: 1, x: 66, y: 44, r: -54, s: 2.05, o: 1, ease: easeInOutQuart },
  ],

  zoEcho: [
    { p: 0, x: 128, y: -22, r: 18, s: 0.55, o: 0 },
    { p: 0.58, x: 128, y: -22, r: 18, s: 0.55, o: 0 },
    { p: 0.68, x: 12, y: -8, r: -6, s: 1.12, o: 1, ease: easeOutExpo },
    { p: 0.82, x: -6, y: 2, r: 8, s: 1.34, o: 1, ease: easeInOutCubic },
    { p: 1, x: -34, y: 18, r: 22, s: 1.9, o: 1, ease: easeInOutQuart },
  ],

  diEcho: [
    { p: 0, x: -128, y: 36, r: -20, s: 0.7, o: 0 },
    { p: 0.66, x: -128, y: 36, r: -20, s: 0.7, o: 0 },
    { p: 0.77, x: 4, y: 8, r: 7, s: 1.08, o: 1, ease: easeOutExpo },
    { p: 0.9, x: 16, y: -6, r: -10, s: 1.28, o: 1, ease: easeInOutCubic },
    { p: 1, x: 42, y: -24, r: 26, s: 1.75, o: 1, ease: easeInOutQuart },
  ],

  neon: [
    { p: 0, x: 44, y: 14, r: 12, s: 0.62, o: 0 },
    { p: 0.5, x: 44, y: 14, r: 12, s: 0.62, o: 0 },
    { p: 0.61, x: 12, y: 4, r: -8, s: 1.18, o: 1, ease: easeOutExpo },
    { p: 0.76, x: -8, y: -8, r: -18, s: 1.5, o: 1, ease: easeInOutCubic },
    { p: 1, x: -30, y: -16, r: -30, s: 2.15, o: 1, ease: easeInOutQuart },
  ],

  ferry: [
    { p: 0, x: -48, y: 34, r: -12, s: 0.78, o: 0 },
    { p: 0.63, x: -48, y: 34, r: -12, s: 0.78, o: 0 },
    { p: 0.73, x: -15, y: 15, r: 6, s: 1.08, o: 1, ease: easeOutExpo },
    { p: 0.88, x: 17, y: -8, r: 18, s: 1.4, o: 1, ease: easeInOutCubic },
    { p: 1, x: 40, y: -28, r: 34, s: 1.85, o: 1, ease: easeInOutQuart },
  ],

  flower: [
    { p: 0, x: 20, y: -52, r: 22, s: 0.5, o: 0 },
    { p: 0.68, x: 20, y: -52, r: 22, s: 0.5, o: 0 },
    { p: 0.79, x: 6, y: -8, r: 8, s: 1.16, o: 1, ease: easeOutExpo },
    { p: 0.91, x: -8, y: 8, r: -10, s: 1.46, o: 1, ease: easeInOutCubic },
    { p: 1, x: -22, y: 24, r: -28, s: 1.95, o: 1, ease: easeInOutQuart },
  ],

  pigeons: [
    { p: 0, x: 44, y: 50, r: -16, s: 0.58, o: 0 },
    { p: 0.76, x: 44, y: 50, r: -16, s: 0.58, o: 0 },
    { p: 0.86, x: 18, y: 14, r: -6, s: 1.1, o: 1, ease: easeOutExpo },
    { p: 0.94, x: 2, y: -2, r: 8, s: 1.36, o: 1, ease: easeInOutCubic },
    { p: 1, x: -12, y: -14, r: 22, s: 1.75, o: 1, ease: easeInOutQuart },
  ],
};

const elements = new Map(
  [...document.querySelectorAll("[data-layer]")].map((element) => [
    element.dataset.layer,
    element,
  ]),
);

function sample(keys, progress) {
  if (progress <= keys[0].p) return keys[0];

  const last = keys[keys.length - 1];
  if (progress >= last.p) return last;

  for (let index = 1; index < keys.length; index += 1) {
    const from = keys[index - 1];
    const to = keys[index];

    if (progress <= to.p) {
      const span = to.p - from.p;
      const raw = span === 0 ? 1 : (progress - from.p) / span;
      const eased = (to.ease ?? easeInOutCubic)(clamp(raw));

      return {
        x: from.x + (to.x - from.x) * eased,
        y: from.y + (to.y - from.y) * eased,
        r: from.r + (to.r - from.r) * eased,
        s: from.s + (to.s - from.s) * eased,
        o: from.o + (to.o - from.o) * eased,
      };
    }
  }

  return last;
}

let currentProgress = 0;

function render(progress) {
  const p = clamp(progress);
  currentProgress = p;

  for (const [name, keys] of Object.entries(scenes)) {
    const element = elements.get(name);
    if (!element) continue;

    const state = sample(keys, p);
    const opacity = clamp(state.o);
    const visible = opacity > 0.002;

    element.style.transform = `translate3d(${state.x}vw, ${state.y}vh, 0) rotate(${state.r}deg) scale(${state.s})`;
    element.style.opacity = visible ? opacity.toFixed(3) : "0";
    element.style.visibility = visible ? "visible" : "hidden";
  }
}

const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
let trigger;

function init() {
  trigger?.kill();
  trigger = undefined;

  if (reduceMotion.matches) {
    // 无障碍静态版：保留一张完整的中间构图，不执行滚动动画。
    render(0.3);
    return;
  }

  trigger = ScrollTrigger.create({
    trigger: "#scroll-track",
    start: "top top",
    end: "bottom bottom",
    onUpdate: (self) => render(self.progress),
    onRefresh: (self) => render(self.progress),
  });

  render(trigger.progress);
}

if ("scrollRestoration" in history) {
  history.scrollRestoration = "manual";
}

window.scrollTo(0, 0);
init();

document.fonts?.ready.then(() => {
  ScrollTrigger.refresh();
  render(trigger ? trigger.progress : currentProgress);
});

reduceMotion.addEventListener("change", () => {
  window.scrollTo(0, 0);
  init();
});

window.addEventListener("orientationchange", () => {
  ScrollTrigger.refresh();
});
