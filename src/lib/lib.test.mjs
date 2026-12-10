import { test } from "node:test";
import assert from "node:assert/strict";
import { sampleDots, stepSpring } from "./dots.ts";
import { easeInOutCubic, easeOut, easeOutExpo, pinProgress, railProgress, stepStyle, sweepProgress } from "./motion.ts";

function image(width, height, pixel) {
  const data = new Uint8ClampedArray(width * height * 4);
  for (let y = 0; y < height; y++)
    for (let x = 0; x < width; x++) data.set(pixel(x, y), (y * width + x) * 4);
  return data;
}

test("threshold : un point par cellule opaque", () => {
  const data = image(8, 8, (x) => (x < 4 ? [0, 0, 0, 255] : [0, 0, 0, 0]));
  const dots = sampleDots(data, 8, 8, { gap: 4, dot: 2, mode: "threshold" });
  assert.deepEqual(dots, [
    { x: 2, y: 2, r: 1 },
    { x: 2, y: 6, r: 1 },
  ]);
});

test("halftone : le rayon suit l'encre, le blanc ne donne rien", () => {
  const data = image(12, 4, (x) =>
    x < 4 ? [0, 0, 0, 255] : x < 8 ? [128, 128, 128, 255] : [255, 255, 255, 255],
  );
  const dots = sampleDots(data, 12, 4, { gap: 4, dot: 2, mode: "halftone" });
  assert.equal(dots.length, 2);
  assert.equal(dots[0].r, 1);
  assert.ok(dots[1].r > 0.5 && dots[1].r < 1);
});

test("stepSpring : repoussé par le curseur puis ramené au repos", () => {
  const dot = { x: 0, y: 0, r: 1, px: 0, py: 0, vx: 0, vy: 0 };
  stepSpring(dot, 10, 0);
  assert.ok(dot.px < 0, "le point fuit le curseur");
  for (let i = 0; i < 300; i++) stepSpring(dot, -1e6, -1e6);
  assert.ok(Math.abs(dot.px) < 0.01 && Math.abs(dot.py) < 0.01);
});

test("easeOut : borné entre 0 et 1, rapide au début", () => {
  assert.equal(easeOut(0), 0);
  assert.equal(easeOut(1), 1);
  assert.equal(easeOut(2), 1);
  assert.equal(easeOut(-1), 0);
  assert.ok(easeOut(0.5) > 0.5);
});

test("railProgress : 0 à 85 % de l'écran, 1 quand le bas passe 45 %", () => {
  assert.equal(railProgress(850, 200, 1000), 0);
  assert.equal(railProgress(250, 200, 1000), 1);
  assert.equal(railProgress(2000, 200, 1000), 0);
  assert.equal(railProgress(-500, 200, 1000), 1);
  assert.equal(railProgress(550, 200, 1000), 0.5);
});

test("easeInOutCubic / easeOutExpo : bornes et symétrie", () => {
  assert.equal(easeInOutCubic(0), 0);
  assert.equal(easeInOutCubic(1), 1);
  assert.equal(easeInOutCubic(0.5), 0.5);
  assert.ok(easeInOutCubic(0.25) < 0.25, "lent au départ");
  assert.ok(easeOutExpo(0) < 0.01);
  assert.equal(easeOutExpo(1), 1);
  assert.ok(easeOutExpo(0.3) > 0.8, "rapide au départ");
});

test("sweepProgress : 0 à 85 % de l'écran, 1 quand le bas passe 35 %", () => {
  assert.equal(sweepProgress(850, 100, 1000), 0);
  assert.equal(sweepProgress(250, 100, 1000), 1);
  assert.equal(sweepProgress(550, 100, 1000), 0.5);
});

test("stepStyle : nette au centre, floue et estompée à côté, masquée loin", () => {
  assert.deepEqual(stepStyle(0), { y: 0, blur: 0, opacity: 1, hidden: false });
  assert.equal(stepStyle(0.1).blur, 0, "pas de flou sous 0,18");
  const next = stepStyle(1);
  assert.equal(next.y, 62);
  assert.ok(Math.abs(next.blur - 12) < 1e-9);
  assert.ok(Math.abs(next.opacity - 0.03) < 1e-9);
  assert.equal(stepStyle(-1.5).hidden, true);
});

test("pinProgress : 0 à l'entrée, 1 à la sortie de la section épinglée", () => {
  assert.equal(pinProgress(0, 3000, 1000), 0);
  assert.equal(pinProgress(-1000, 3000, 1000), 0.5);
  assert.equal(pinProgress(-2500, 3000, 1000), 1);
  assert.equal(pinProgress(200, 3000, 1000), 0);
});
