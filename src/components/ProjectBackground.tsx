import { useEffect, useRef } from "react";

export default function ProjectBackground({
  dark = false,
  interactive = true,
}: {
  dark?: boolean;
  interactive?: boolean;
}) {
  const canvas = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const node = canvas.current!;
    const ctx = node.getContext("2d")!;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    let w = 0,
      h = 0,
      frame = 0,
      phase = 0,
      visible = false;
    let x = 0,
      y = 0,
      targetX = 0,
      targetY = 0,
      strength = 0,
      hover = false;
    let lines: number[][] = [];
    const step = 10;
    let lastDraw = 0;
    let scrollTimer = 0;
    function draw(time: number) {
      frame = 0;
      if (!visible) return;
      const elapsed = Math.min(50, time - lastDraw);
      lastDraw = time;
      const frames = elapsed * 0.06;
      const active = hover && !reduced.matches;
      strength += ((active ? 1 : 0) - strength) * (1 - 0.91 ** frames);
      const follow = 1 - 0.86 ** frames;
      x += (targetX - x) * follow;
      y += (targetY - y) * follow;
      phase += 0.048 * frames;
      ctx.clearRect(0, 0, w, h);
      const radius = Math.min(430, Math.max(220, w * 0.31));
      if (strength > 0.005) {
        const light = ctx.createRadialGradient(x, y, 0, x, y, radius);
        light.addColorStop(
          0,
          "rgba(80,148,255," + (dark ? 0.34 : 0.32) * strength + ")",
        );
        light.addColorStop(0.52, "rgba(155,124,255," + 0.15 * strength + ")");
        light.addColorStop(1, "rgba(167,209,255,0)");
        ctx.fillStyle = light;
        ctx.fillRect(x - radius, y - radius, radius * 2, radius * 2);
      }
      lines.forEach((line, i) => {
        ctx.beginPath();
        for (let j = 0; j < line.length; j++) {
          const px = j * step,
            py = line[j];
          const dx = px - x,
            dy = py - y;
          const squared = dx * dx + dy * dy;
          if (squared >= radius * radius || strength < 0.005) {
            ctx.lineTo(px, py);
            continue;
          }
          const d = Math.sqrt(squared);
          const influence = Math.max(0, 1 - d / radius);
          const bend =
            strength *
            influence ** 2 *
            (0.68 + 0.42 * Math.sin(d * 0.052 - phase * 2));
          ctx.lineTo(px + dx * bend, py + dy * bend);
        }
        const accent = i % 5 === 0;
        ctx.strokeStyle = dark
          ? accent
            ? "#789bff32"
            : "#909df11a"
          : accent
            ? "#5387df52"
            : "#768fce31";
        ctx.lineWidth = i % 5 === 0 ? 1.35 : 1;
        ctx.stroke();
      });
      if (!scrollTimer && (active || strength > 0.005)) schedule();
    }
    function schedule() {
      if (!frame && visible && !scrollTimer) frame = requestAnimationFrame(draw);
    }
    function resize() {
      w = node.clientWidth;
      h = node.clientHeight;
      const ratio = Math.min(devicePixelRatio, 1.5);
      node.width = w * ratio;
      node.height = h * ratio;
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      lines = [];
      for (let v = -120; v < h + 120; v += 16) {
        const line = [];
        for (let u = 0; u < w + step; u += step) {
          line.push(
            v +
              52 * Math.sin(u / 180 + v / 132) +
              27 * Math.cos(u / 102 - v / 86) +
              16 * Math.sin(u / 73 + v / 160),
          );
        }
        lines.push(line);
      }
      schedule();
    }
    let pointer: { x: number; y: number } | undefined;
    function updatePointer() {
      if (!pointer || !visible) return;
      const rect = node.getBoundingClientRect();
      targetX = pointer.x - rect.left;
      targetY = pointer.y - rect.top;
      if (targetX < 0 || targetY < 0 || targetX > w || targetY > h) {
        clearHover();
        return;
      }
      if (reduced.matches) return;
      if (!hover) {
        x = targetX;
        y = targetY;
      }
      hover = true;
      schedule();
    }
    function move(e: PointerEvent) {
      if (e.pointerType === "touch") return;
      pointer = { x: e.clientX, y: e.clientY };
      if (!scrollTimer) updatePointer();
    }
    // The canvas is sticky. Reuse its last frame while the content moves.
    function onScroll() {
      if (!visible) return;
      window.clearTimeout(scrollTimer);
      scrollTimer = window.setTimeout(() => {
        scrollTimer = 0;
        updatePointer();
        schedule();
      }, 100);
    }
    function clearHover() {
      hover = false;
      if (strength > 0.005) schedule();
    }
    function leave() {
      pointer = undefined;
      clearHover();
    }
    const size = new ResizeObserver(resize);
    const view = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (!visible) {
        clearHover();
        strength = 0;
      } else updatePointer();
      schedule();
    });
    size.observe(node);
    view.observe(node);
    if (interactive) {
      window.addEventListener("pointermove", move, true);
      window.addEventListener("scroll", onScroll, { passive: true });
      document.documentElement.addEventListener("pointerleave", leave);
      window.addEventListener("blur", leave);
    }
    return () => {
      cancelAnimationFrame(frame);
      window.clearTimeout(scrollTimer);
      size.disconnect();
      view.disconnect();
      window.removeEventListener("pointermove", move, true);
      window.removeEventListener("scroll", onScroll);
      document.documentElement.removeEventListener("pointerleave", leave);
      window.removeEventListener("blur", leave);
    };
  }, [dark, interactive]);
  return (
    <div aria-hidden className="project-waves">
      <canvas ref={canvas} />
    </div>
  );
}
