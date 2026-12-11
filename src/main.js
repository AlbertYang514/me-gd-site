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
    { p: 0.16, x: 8, y: 2, r: -12, s: 1.18, o: 1, ease: easeInOutCubic },
    { p: 0.24, x: 10, y: 2, r: -16, s: 1.3, o: 1, ease: easeInOutCubic },
    // 稳定段落：滚动继续，构图不动，留出阅读「坐低」的时间。
    { p: 0.38, x: 10, y: 2, r: -16, s: 1.3, o: 1, ease: linear },
    { p: 0.5, x: 16, y: 6, r: 26, s: 1.65, o: 1, ease: easeInOutCubic },
    { p: 0.64, x: 24, y: 10, r: 54, s: 1.95, o: 1, ease: easeInOutCubic },
    { p: 0.8, x: 30, y: 12, r: 86, s: 2.25, o: 1, ease: easeInOutCubic },
    { p: 1, x: 36, y: 16, r: 116, s: 2.55, o: 1, ease: easeInOutQuart },
  ],

  zo: [
    { p: 0, x: -128, y: 38, r: -26, s: 1.45, o: 0 },
    { p: 0.06, x: -128, y: 38, r: -26, s: 1.45, o: 0 },
    { p: 0.12, x: -42, y: 14, r: -12, s: 1.2, o: 1, ease: easeOutExpo },
    { p: 0.2, x: 0, y: 0, r: -2, s: 1.02, o: 1, ease: easeOutExpo },
    { p: 0.24, x: 0, y: 0, r: 0, s: 1, o: 1, ease: linear },
    { p: 0.38, x: 0, y: 0, r: 0, s: 1, o: 1, ease: linear },
    { p: 0.5, x: -8, y: -4, r: 8, s: 1.08, o: 1, ease: easeInOutCubic },
    { p: 0.64, x: -28, y: -12, r: 22, s: 1.3, o: 1, ease: easeInOutCubic },
    { p: 0.8, x: -52, y: -20, r: 38, s: 1.55, o: 1, ease: easeInOutCubic },
    { p: 1, x: -76, y: -28, r: 58, s: 1.85, o: 1, ease: easeInOutQuart },
  ],

  di: [
    { p: 0, x: 132, y: -34, r: 24, s: 1.3, o: 0 },
    { p: 0.14, x: 132, y: -34, r: 24, s: 1.3, o: 0 },
    { p: 0.22, x: 40, y: -11, r: 10, s: 1.15, o: 1, ease: easeOutExpo },
    { p: 0.26, x: 0, y: 0, r: 0, s: 1, o: 1, ease: easeOutExpo },
    { p: 0.38, x: 0, y: 0, r: 0, s: 1, o: 1, ease: linear },
    { p: 0.5, x: 6, y: 4, r: -8, s: 1.08, o: 1, ease: easeInOutCubic },
    { p: 0.64, x: 20, y: 12, r: -20, s: 1.28, o: 1, ease: easeInOutCubic },
    { p: 0.8, x: 36, y: 22, r: -34, s: 1.5, o: 1, ease: easeInOutCubic },
    { p: 1, x: 54, y: 32, r: -48, s: 1.75, o: 1, ease: easeInOutQuart },
  ],

  zoEcho: [
    { p: 0, x: 100, y: -10, r: 12, s: 0.6, o: 0 },
    { p: 0.5, x: 100, y: -10, r: 12, s: 0.6, o: 0 },
    { p: 0.58, x: 10, y: 0, r: -8, s: 0.95, o: 1, ease: easeOutExpo },
    { p: 0.72, x: -6, y: 8, r: 6, s: 1.1, o: 1, ease: easeInOutCubic },
    { p: 1, x: -18, y: 16, r: 16, s: 1.35, o: 1, ease: easeInOutQuart },
  ],

  diEcho: [
    { p: 0, x: -100, y: 20, r: -12, s: 0.6, o: 0 },
    { p: 0.64, x: -100, y: 20, r: -12, s: 0.6, o: 0 },
    { p: 0.72, x: 0, y: 0, r: 6, s: 0.92, o: 1, ease: easeOutExpo },
    { p: 0.86, x: 8, y: -6, r: -6, s: 1.05, o: 1, ease: easeInOutCubic },
    { p: 1, x: 18, y: -16, r: 14, s: 1.2, o: 1, ease: easeInOutQuart },
  ],

  neon: [
    { p: 0, x: 30, y: -20, r: 8, s: 0.55, o: 0 },
    { p: 0.46, x: 30, y: -20, r: 8, s: 0.55, o: 0 },
    { p: 0.56, x: 4, y: -6, r: -4, s: 0.8, o: 1, ease: easeOutExpo },
    { p: 0.72, x: -4, y: -8, r: -8, s: 0.95, o: 1, ease: easeInOutCubic },
    { p: 1, x: -12, y: -12, r: -14, s: 1.12, o: 1, ease: easeInOutQuart },
  ],

  ferry: [
    { p: 0, x: -30, y: 30, r: -8, s: 0.7, o: 0 },
    { p: 0.6, x: -30, y: 30, r: -8, s: 0.7, o: 0 },
    { p: 0.7, x: -8, y: 12, r: 4, s: 0.92, o: 1, ease: easeOutExpo },
    { p: 0.85, x: 10, y: -2, r: 10, s: 1.08, o: 1, ease: easeInOutCubic },
    { p: 1, x: 26, y: -14, r: 18, s: 1.25, o: 1, ease: easeInOutQuart },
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
