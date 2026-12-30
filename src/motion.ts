import { useEffect } from "react";
const clamp = (v: number) => Math.min(1, Math.max(0, v));
export const reduced = () =>
  matchMedia("(prefers-reduced-motion: reduce)").matches;
export function useMotion(active: (s: string) => void, tr: boolean) {
  useEffect(() => {
    const root = document.documentElement;
    const sections = Array.from(
      document.querySelectorAll<HTMLElement>("section"),
    );
    const words = Array.from(
      document.querySelectorAll<HTMLElement>(".story span"),
    );
    const stage = document.querySelector<HTMLElement>(".stage")!;
    const rig = stage.querySelector<HTMLElement>(".rig")!;
    const storyHeight = () => document.querySelector("h2.story")!.clientHeight;
    const cursor = document.getElementById("cursor")!;
    let raf = 0,
      y = scrollY,
      step = -1,
      settle = 0;
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    function render() {
      raf = 0;
      const h = innerHeight;
      const still = reduced();
      const states = sections.map((s) => {
        const r = s.getBoundingClientRect();
        const pin = s.firstElementChild as HTMLElement;
        const range = r.height - pin.offsetHeight;
        const pinned =
          !still && range > 1 && getComputedStyle(pin).position === "sticky";
        return { s, r, pinned, p: pinned ? clamp(-r.top / range) : 1 };
      });
      const titleHeight = storyHeight();
      const zoom = Math.max(
        innerWidth / (rig.offsetWidth * 0.55),
        h / (rig.offsetHeight * 0.45),
      );
      root.style.setProperty(
        "--progress",
        String(scrollY / Math.max(1, root.scrollHeight - h)),
      );
      let id = "home";
      for (const { s, r, pinned, p } of states) {
        if (r.top < h * 0.45) id = s.id;
        if (r.top > h || r.bottom < 0) continue;
        s.style.setProperty("--p", String(s.id === "home" && !pinned ? 0 : p));
        if (s.id === "home") {
          const travel = pinned ? clamp(p / 0.62) : 0;
          const ease = travel * travel * (3 - 2 * travel);
          rig.style.setProperty("--zoom", String(zoom ** ease));
          s.toggleAttribute("data-hidden", pinned && p > 0.43);
          s.style.setProperty(
            "--speed",
            String(Math.min(1, Math.abs(y - scrollY) / 60)),
          );
          clearTimeout(settle);
          settle = window.setTimeout(
            () => s.style.setProperty("--speed", "0"),
            90,
          );
        }
        if (s.id === "contact" || s.id === "passion")
          s.style.setProperty(
            "--join",
            String(still ? 1 : clamp((1 - r.top / h) * 1.12)),
          );
        if (s.id === "about") {
          const reveal = still
            ? 1
            : clamp((h * 0.82 - r.top) / (h * 0.65 + titleHeight * 0.45));
          words.forEach(
            (w, i) =>
              (w.style.opacity = String(
                0.53 + 0.47 * clamp(reveal * words.length - i),
              )),
          );
        }
        if (s.id === "architecture") {
          const next = !pinned ? 0 : Math.min(5, Math.floor(p * 6 + 0.1));
          if (step !== next) {
            step = next;
            s.dispatchEvent(new CustomEvent("step", { detail: step }));
          }
        }
      }
      y = scrollY;
      active(id === "passion" ? "about" : id === "road" ? "projects" : id);
    }
    function schedule() {
      if (!raf) raf = requestAnimationFrame(render);
    }
    function pointer(e: PointerEvent) {
      if (e.pointerType !== "mouse" || reduced()) return;
      const x = e.clientX,
        y = e.clientY;
      if (scrollY < innerHeight) {
        stage.style.setProperty("--x", String(x / innerWidth - 0.5));
        stage.style.setProperty("--y", String(y / innerHeight - 0.5));
      }
      cursor.style.transform = "translate(" + x + "px," + y + "px)";
      const button = (e.target as Element).closest<HTMLElement>(".btn");
      cursor.classList.toggle("over", !!button);
      if (button) {
        const r = button.getBoundingClientRect();
        button.style.translate =
          (x - r.x - r.width / 2) * 0.09 +
          "px " +
          (y - r.y - r.height / 2) * 0.12 +
          "px";
        button.onpointerleave = () => (button.style.translate = "");
      }
    }
    const observer = new ResizeObserver(schedule);
    observer.observe(document.body);
    motion.addEventListener("change", schedule);
    render();
    addEventListener("scroll", schedule, { passive: true });
    addEventListener("resize", schedule);
    addEventListener("pointermove", pointer);
    return () => {
      clearTimeout(settle);
      observer.disconnect();
      motion.removeEventListener("change", schedule);
      cancelAnimationFrame(raf);
      removeEventListener("scroll", schedule);
      removeEventListener("resize", schedule);
      removeEventListener("pointermove", pointer);
    };
  }, [active, tr]);
}
// Perspective projection of a rotating lattice. Each cell has an independent explosion vector.
export function drawNetwork(canvas: HTMLCanvasElement) {
  const ctx = canvas.getContext("2d");
  if (!ctx) {
    canvas.parentElement?.classList.add("static-core");
    return;
  }
  const section = canvas.closest("section")!;
  const small = innerWidth < 720 || navigator.hardwareConcurrency <= 4;
  const high = !small && navigator.hardwareConcurrency >= 10;
  const side = small ? 3 : 4;
  let quality = small ? 1 : high ? 1.75 : 1.3;
  let samples = 0,
    elapsed = 0;
  const cells = Array.from({ length: side ** 3 }, (_, i) =>
    [i % side, Math.floor(i / side) % side, Math.floor(i / side ** 2)].map(
      (v) => v - (side - 1) / 2,
    ),
  );
  const corners = Array.from({ length: 8 }, (_, i) =>
    [1, 2, 4].map((b) => (i & b ? 0.24 : -0.24)),
  );
  let raf = 0,
    last = 0,
    visible = false;
  const media = matchMedia("(prefers-reduced-motion: reduce)");
  function schedule() {
    const progress = Number(section.style.getPropertyValue("--p"));
    if (visible && !document.hidden && !media.matches && progress >= 0.36) {
      if (!raf) raf = requestAnimationFrame(frame);
    } else {
      cancelAnimationFrame(raf);
      raf = last = 0;
    }
  }
  function frame(t: number) {
    raf = requestAnimationFrame(frame);
    if (last) {
      elapsed += t - last;
      if (++samples === 60) {
        const avg = elapsed / samples;
        quality = Math.max(
          0.75,
          Math.min(
            small ? 1 : high ? 1.75 : 1.3,
            quality + (avg > 19 ? -0.25 : avg < 10 ? 0.1 : 0),
          ),
        );
        elapsed = samples = 0;
      }
    }
    last = t;
    const progress = Number(section.style.getPropertyValue("--p"));
    const p = clamp((progress - 0.28) * 1.24);
    const size = Math.round(
      canvas.clientWidth * Math.min(devicePixelRatio, quality),
    );
    if (canvas.width !== size) canvas.width = canvas.height = size;
    const c = ctx!;
    c.clearRect(0, 0, size, size);
    const yaw = t * 0.00008 + p * 1.8 + 0.7,
      cos = Math.cos(yaw),
      sin = Math.sin(yaw);
    const project = ([x, y, z]: number[]) => {
      const depth = z * cos - x * sin;
      const scale =
        (size * (small ? 1.22 : 0.98)) /
        Math.max(2, 10 - 2 * p + depth * 0.85 - y * 0.5);
      return [
        size / 2 + (x * cos + z * sin) * scale,
        size / 2 + (y * 0.85 + depth * 0.5) * scale,
      ];
    };
    const nodes = cells.map((v, i) =>
      v.map(
        (x, j) =>
          x * (1 + p * p * 2) + Math.sin(i * 17 + j + t * 0.001) * p * 0.85,
      ),
    );
    function line(a: number[], b: number[]) {
      c.moveTo(a[0], a[1]);
      c.lineTo(b[0], b[1]);
    }
    const ordered = nodes
      .map((v, i) => ({
        v,
        i,
        depth: (v[2] * cos - v[0] * sin) * 0.85 - v[1] * 0.5,
      }))
      .sort((a, b) => b.depth - a.depth);
    ordered.forEach(({ v, i }) => {
      const a = project(v);
      c.strokeStyle = "rgba(67,142,255," + (0.22 + 0.25 * p) + ")";
      c.beginPath();
      for (const step of [1, side, side * side])
        if (nodes[i + step] && Math.floor(i / step) % side !== side - 1) {
          const b = project(nodes[i + step]);
          line(a, b);
          const f = (i * 0.33 + t * 0.0003 + p * 2) % 1;
          c.fillStyle = "#6ccdff";
          c.fillRect(a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f, 2, 2);
        }
      c.stroke();
      const cube = corners.map((u) => project(u.map((x, k) => x + v[k])));
      const light = (1 + Math.sin(i + t * 0.002)) * 0.5;
      for (const face of [
        [0, 1, 5, 4],
        [0, 2, 3, 1],
        [0, 4, 6, 2],
        [4, 6, 7, 5],
        [1, 3, 7, 5],
      ]) {
        c.beginPath();
        face.forEach((j) => c.lineTo(cube[j][0], cube[j][1]));
        c.fillStyle =
          "rgba(10," + (27 + 42 * light) + "," + (62 + 138 * light) + ",.32)";
        c.fill();
      }
      c.beginPath();
      cube.forEach((q, k) => {
        for (const b of [1, 2, 4]) if (!(k & b)) line(q, cube[k + b]);
      });
      c.strokeStyle =
        "rgba(106,186,255," + (0.5 + 0.35 * Math.sin(i + t * 0.002)) + ")";
      c.stroke();
      c.fillStyle = "#acfaff";
      c.fillRect(a[0] - 2, a[1] - 2, 4, 4);
    });
  }
  const observer = new IntersectionObserver(([e]) => {
    visible = e.isIntersecting;
    schedule();
  });
  const changes = new MutationObserver(schedule);
  changes.observe(section, { attributes: true, attributeFilter: ["style"] });
  media.addEventListener("change", schedule);
  document.addEventListener("visibilitychange", schedule);
  observer.observe(canvas);
  return () => {
    observer.disconnect();
    document.removeEventListener("visibilitychange", schedule);
    changes.disconnect();
    media.removeEventListener("change", schedule);
    cancelAnimationFrame(raf);
  };
}
