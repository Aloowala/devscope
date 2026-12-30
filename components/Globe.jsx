import { useEffect, useRef } from "react";

// What clients write, and how many seconds one full turn takes. Top to bottom.
const LINES = [
  ["call me", 16],
  ["asap please", 24],
  ["budget is tight", 38],
  ["can you do it by friday?", 30],
  ["make it modern", 48],
  ["create a site for me like this one", 36],
  ["urgent!", 20],
  ["same like that site but different", 44],
  ["just a simple website", 32],
  ["i will send photos later", 52],
  ["make the logo bigger", 28],
  ["how much?", 40],
  ["thanks", 18],
];
const RED = "urgent!";
const TILT = 0.3; // we look at it a little from above
const LETTERS = [...new Set(`${LINES.map((l) => l[0].toUpperCase()).join("")}·`)];

function spin(canvas) {
  const ctx = canvas.getContext("2d");
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const css = getComputedStyle(canvas);
  const sheet = document.createElement("canvas");
  let cell = 0;
  let frame = 0;

  // Every letter is drawn once, all on one sheet: black in the top row, red below.
  // Moving pictures is much faster than drawing text again.
  function drawSheet(px) {
    cell = Math.ceil(px * 1.5);
    sheet.width = cell * LETTERS.length;
    sheet.height = cell * 2;
    const c = sheet.getContext("2d");
    c.font = `700 ${px}px ${css.fontFamily}`;
    c.textAlign = "center";
    c.textBaseline = "middle";
    ["--color-ink", "--color-must"].forEach((color, row) => {
      c.fillStyle = css.getPropertyValue(color);
      LETTERS.forEach((ch, n) => c.fillText(ch, (n + 0.5) * cell, (row + 0.5) * cell));
    });
  }

  function draw(ms) {
    const size = canvas.clientWidth;
    const dpr = window.devicePixelRatio || 1;
    const R = size * 0.49;
    const px = R * 0.125;
    if (canvas.width !== Math.round(size * dpr)) {
      canvas.width = canvas.height = Math.round(size * dpr);
      drawSheet(px * dpr);
    }
    const sinT = Math.sin(TILT);
    const cosT = Math.cos(TILT);
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    const letter = (n, row, x, y, right, down, alpha) => {
      ctx.globalAlpha = alpha;
      ctx.setTransform(...right, ...down, (size / 2 + x) * dpr, (size / 2 + y) * dpr);
      ctx.drawImage(sheet, n * cell, row * cell, cell, cell, -cell / 2, -cell / 2, cell, cell);
    };
    const front = [];
    LINES.forEach(([words, turn], line) => {
      const lat = ((6 - line) * 12.2 * Math.PI) / 180;
      const cosL = Math.cos(lat);
      const sinL = Math.sin(lat);
      const text = `${words.toUpperCase()} · `;
      const all = text.repeat(Math.max(1, Math.round((2 * Math.PI * R * cosL) / (text.length * px * 0.66))));
      const turned = still ? 0 : (ms / 1000 / turn) * 2 * Math.PI;
      const row = words === RED ? 1 : 0;
      for (let i = 0; i < all.length; i++) {
        if (all[i] === " ") continue;
        const lon = (i / all.length) * 2 * Math.PI - turned;
        const s = Math.sin(lon);
        const c = Math.cos(lon);
        const depth = sinL * sinT + cosL * c * cosT; // 1 is nearest to us, below 0 is the far side
        const at = [LETTERS.indexOf(all[i]), row, R * cosL * s, -R * (sinL * cosT - cosL * c * sinT)];
        // The letter lies flat on the ball: its "right" and its "down", as we see them.
        at.push([c, -s * sinT], [sinL * s, cosL * cosT + sinL * c * sinT]);
        if (depth < 0) letter(...at, 0.1);
        else front.push([...at, Math.min(1, 0.3 + depth * 1.4)]);
      }
    });
    front.forEach((l) => letter(...l));
    if (!still) frame = requestAnimationFrame(draw);
  }

  frame = requestAnimationFrame(draw);
  return () => cancelAnimationFrame(frame);
}

export default function Globe() {
  const canvas = useRef(null);
  useEffect(() => spin(canvas.current), []);
  return <canvas ref={canvas} aria-hidden="true" className="mx-auto aspect-square w-full max-w-[320px] sm:max-w-[400px]" />;
}
