import {
  motion,
  useScroll,
  useTransform,
  useReducedMotion,
} from "framer-motion";
import { useEffect, useRef } from "react";

// Paint a repeatable mountain landscape once per size, without an animation loop.
function paint(
  canvas: HTMLCanvasElement,
  sky: HTMLCanvasElement,
  mountains: HTMLCanvasElement,
) {
  const c = canvas.getContext("2d");
  if (!c) return;
  let seed = 352;
  const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const w = canvas.clientWidth,
    h = canvas.clientHeight;
  const scale = Math.min(devicePixelRatio, 2);
  canvas.width = w * scale;
  canvas.height = h * scale;
  c.scale(scale, scale);
  function gradient(top: number, bottom: number, colors: string[]) {
    const fill = c!.createLinearGradient(0, top, 0, bottom);
    colors.forEach((color, i) =>
      fill.addColorStop(i / (colors.length - 1), color),
    );
    return fill;
  }
  c.fillStyle = gradient(0, h * 0.8, [
    "#070e26",
    "#172857",
    "#485299",
    "#bd83b3",
    "#ffbd97",
  ]);
  c.fillRect(0, 0, w, h);
  for (let i = 0; i < w * 0.6; i++) {
    const x = random() * w,
      y = random() * h * 0.62,
      r = random() ** 4 * 1.25 + 0.25;
    c.fillStyle = "rgba(255,255,255," + random() * 0.88 + ")";
    c.beginPath();
    c.arc(x, y, r, 0, Math.PI * 2);
    c.fill();
    if (r > 1.43) {
      c.fillRect(x - 4, y - 0.32, 8, 0.64);
      c.fillRect(x - 0.32, y - 4, 0.64, 8);
    }
  }
  const moonX = w * 0.82,
    moonY = h * 0.23,
    r = Math.min(w * 0.039, 36);
  const glow = c.createRadialGradient(moonX, moonY, 0, moonX, moonY, r * 5);
  glow.addColorStop(0, "#ffecd788");
  glow.addColorStop(1, "#ffe7cd00");
  c.fillStyle = glow;
  c.fillRect(0, 0, w, h);
  c.fillStyle = "#fff2da";
  c.beginPath();
  c.arc(moonX, moonY, r, 0, Math.PI * 2);
  c.fill();

  // Cache each depth plane separately so scrolling only moves the compositor layers.
  function savePlane(target: HTMLCanvasElement) {
    target.width = canvas.width;
    target.height = canvas.height;
    target.getContext("2d")?.drawImage(canvas, 0, 0);
    c!.clearRect(0, 0, w, h);
  }
  savePlane(sky);
  const shore = h * 0.79;
  // Each profile is sampled from left to right, then broken up with smaller ridges.
  function ridge(profile: number[], top: string, bottom: string, trees = 0) {
    const ctx = c!;
    const step = w / (profile.length - 1);
    const heights: number[] = [];
    for (let x = 0; x <= w; x++) {
      const j = Math.min(profile.length - 2, Math.floor(x / step));
      let y = h * (profile[j] + (profile[j + 1] - profile[j]) * (x / step - j));
      for (let k = 1; k <= 32; k *= 2)
        y +=
          (Math.sin((x * k) / 21 + profile[0] * k * 29) * h * 0.007) /
          k ** 0.63;
      heights.push(y + random() * 2);
    }
    ctx.fillStyle = gradient(
      h * Math.min(...profile),
      Math.min(h, shore + trees),
      [top, bottom],
    );
    ctx.beginPath();
    ctx.moveTo(0, h);
    heights.forEach((y, x) => ctx.lineTo(x, y));
    ctx.lineTo(w, h);
    ctx.fill();
    if (!trees) return;
    for (let x = 0; x < w; x += 1 + Math.floor(random() * trees * 0.06)) {
      const size =
        trees *
        (0.16 + random() ** 3) *
        (0.12 + Math.abs((2 * x) / w - 1) ** 2);
      pine(ctx, x, heights[x] + 3, size);
    }
  }
  ridge(
    [
      0.56, 0.51, 0.64, 0.59, 0.68, 0.66, 0.72, 0.67, 0.64, 0.55, 0.61, 0.49,
      0.54,
    ],
    "#60558d",
    "#db91a2",
  );
  ridge(
    [0.59, 0.66, 0.62, 0.71, 0.69, 0.73, 0.775, 0.71, 0.68, 0.62, 0.65, 0.57],
    "#3f4378",
    "#986792",
  );
  ridge(
    [0.61, 0.69, 0.71, 0.75, 0.79, 0.79, 0.79, 0.74, 0.72, 0.67, 0.59],
    "#252d5a",
    "#614972",
    12,
  );
  // Restore the open water between the headlands.
  c.fillStyle = gradient(shore, h, [
    "#fac1a5",
    "#a072a2",
    "#413771",
    "#10182e",
  ]);
  c.fillRect(0, shore, w, h - shore);
  for (let i = 0; i < 1300; i++) {
    c.fillStyle = random() > 0.45 ? "#ffe6ca50" : "#342e662b";
    c.fillRect(
      random() * w,
      shore + random() * (h - shore),
      random() * w * 0.045,
      random() * 1.5,
    );
  }
  savePlane(mountains);
  ridge(
    [0.66, 0.71, 0.78, 0.81, 0.85, 0.93, 0.89, 0.83, 0.78, 0.74, 0.65],
    "#24234c",
    "#393567",
    32,
  );
  ridge(
    [0.69, 0.8, 0.85, 0.89, 0.98, 1.06, 0.94, 0.89, 0.84, 0.76],
    "#151a35",
    "#211f40",
    65,
  );
  ridge(
    [0.8, 0.9, 0.94, 0.99, 1.03, 0.99, 0.96, 0.89, 0.81],
    "#080c1b",
    "#080c1b",
    114,
  );
  c.fillStyle = "#080c1b";
  for (const [x, y, size] of [
    [0.025, 0.86, 0.54],
    [0.085, 0.94, 0.45],
    [0.14, 0.98, 0.29],
    [0.95, 0.91, 0.49],
    [0.89, 0.97, 0.37],
    [0.993, 0.89, 0.61],
  ])
    pine(c, x * w, y * h, Math.min(size * h, size * w * 0.91));
}
function pine(
  c: CanvasRenderingContext2D,
  x: number,
  base: number,
  size: number,
) {
  c.beginPath();
  c.moveTo(x, base - size);
  c.lineTo(x - size * 0.009, base);
  c.lineTo(x + size * 0.009, base);
  c.closePath();
  c.fill();
  const branches = size > 90 ? 46 : 13;
  for (const side of [-1, 1]) {
    c.beginPath();
    for (let i = 1; i <= branches; i++) {
      const t = i / branches,
        y = base - size + t * size;
      const length =
        size * side * t ** 0.79 * (0.118 + 0.041 * Math.sin(x + i * 74));
      c.moveTo(x, y - size * 0.09);
      for (let j = 1; j <= 8; j++) {
        const f = j / 8;
        c.lineTo(
          x + length * f,
          y + size * (f * 0.09 - 0.084 + Math.sin(i * j + x) * 0.008),
        );
        c.lineTo(x + length * f * 0.84, y + size * (f * 0.09 - 0.064));
      }
      c.lineTo(x + length, y + size * 0.027);
      c.lineTo(x, y - size * 0.012);
      c.closePath();
    }
    c.fill();
  }
}

export default function DynamicBackground() {
  const scene = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: scene,
    offset: ["start start", "end start"],
  });
  const skyY = useTransform(scrollYProgress, [0, 1], ["0%", "48%"]);
  const hillsY = useTransform(scrollYProgress, [0, 1], ["0%", "22%"]);
  useEffect(() => {
    const node = scene.current!;
    const [sky, hills, front] = node.querySelectorAll("canvas");
    const observer = new ResizeObserver(() => paint(front, sky, hills));
    observer.observe(node);
    return () => observer.disconnect();
  }, []);
  return (
    <div className="scene" ref={scene} aria-hidden>
      <motion.div className="sky" style={{ y: reduced ? 0 : skyY }}>
        <canvas />
        {Array.from({ length: 36 }, (_, i) => (
          <i
            key={i}
            className="spark"
            style={{
              left: ((i * 37.37) % 100) + "%",
              top: ((i * i * 13.83 + 7) % 53) + "%",
              animationDelay: -i * 0.47 + "s",
            }}
          />
        ))}
        <b className="meteor" />
        <b className="meteor second" />
      </motion.div>
      <motion.canvas style={{ y: reduced ? 0 : hillsY }} />
      <canvas />
      {Array.from({ length: 20 }, (_, i) => (
        <i
          className="firefly"
          key={i}
          style={{
            left: ((i * 61.803 + 5) % 100) + "%",
            bottom: ((i * i * 7.7) % 25) + "%",
            animationDelay: -i * 1.67 + "s",
            animationDuration: 6 + (i % 6) + "s",
          }}
        />
      ))}
    </div>
  );
}
