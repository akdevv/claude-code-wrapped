// Mascot rig and the 12 story cards. Exposes window.WrappedCards.
// Needs <defs id="parts"> in the page before this script.
// Pages also use these globals: poseRig, sample, at, rays, seal, label, ellipse, sparkle, ink, white, yellow.
"use strict";
const ink = "#171610",
  white = "#fffdf6",
  orange = "#ff5931",
  yellow = "#ffe345",
  lav = "#c3adff";
const repeat = (n, fn) => Array.from({ length: n }, (_, i) => fn(i)).join("");
const group = (transform, art) => `<g transform="${transform}">${art}</g>`;
const at = (x, y, art, r = 0, sx = 1, sy = sx) =>
  group(`translate(${x} ${y}) rotate(${r}) scale(${sx} ${sy})`, art);
const use = (id) => `<use href="#${id}"/>`;
const p = (d, f = "none", s = ink, w = 3) =>
  `<path d="${d}" fill="${f}" stroke="${s}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"/>`;
const ellipse = (x, y, a, b, f = ink, s = "none", w = 2) =>
  `<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${f}" stroke="${s}" stroke-width="${w}"/>`;
const rays = (color) =>
  ellipse(0, 0, 52, 52, color) +
  repeat(12, (i) =>
    at(
      0,
      0,
      `<rect x="-13" y="-88" width="26" height="88" rx="3" fill="${color}"/>`,
      30 * i,
    ),
  );
const seal = p(
  "M" +
    repeat(40, (i) => {
      const t = (i * Math.PI) / 20,
        r = i % 2 ? 53 : 62;
      return [r * Math.cos(t), r * Math.sin(t)] + " ";
    }) +
    "Z",
  yellow,
);

// Wrist at (0,0). The forearm enters from above. All glove cuts share this seam.
const cuff =
  p(
    "M-13 -5 Q0 -2 13 -5 C20 -6 21 5 15 7 Q0 12 -15 7 C-21 5 -20 -6 -13 -5Z",
    white,
  ) + p("M-13 4 Q-9 6 -5 6", "none", ink, 1.8);
const relaxed =
  p(
    "M-12 4 C-16 10 -26 16 -22 25 Q-19 31 -12 26 C-14 38 -6 41 -1 37 Q8 42 13 34 C24 34 23 16 12 4Z",
    white,
  ) + p("M-12 26 Q-12 21 -8 19 M-1 37 L-1 29 M13 34 L11 27", "none", ink, 2.5);
const fist =
  p(
    "M-12 4 Q-25 12 -20 24 Q-21 34 -11 34 Q-4 41 4 36 Q14 39 17 30 Q26 23 12 4Z",
    white,
  ) +
  p(
    "M-20 24 Q-17 18 -7 17 C3 16 4 25 -6 27 L-11 28 M-11 34 L-10 28 M4 36 L5 29 M17 30 L15 24",
    "none",
    ink,
    2.5,
  );
const palm =
  p(
    "M-12 4 C-16 12 -30 17 -26 24 Q-22 31 -13 23 L-19 40 C-22 49 -10 52 -7 43 L-3 31 L-4 49 C-4 58 9 57 9 48 L9 31 L13 42 C16 51 27 47 24 37 L20 20 Q18 11 12 4Z",
    white,
  ) + p("M-13 23 Q-5 24 -2 16", "none", ink, 2.5);
const tap =
  p(
    "M-12 3 Q-21 9 -21 24 Q-21 31 -14 30 L-14 38 C-14 46 -3 46 -3 38 L-2 30 Q4 38 10 31 Q18 34 20 25 Q21 13 12 4Z",
    white,
  ) + p("M-14 30 L-13 23 M-2 30 L-1 22 M10 31 L10 23", "none", ink, 2.5);

// The ankle sits inside the opening. The outsole including its stroke ends at y=24.
const heel =
  p("M-20 6 L-20 -10 C-20 -19 15 -18 17 -10 L18 6Z", white) +
  ellipse(-2, -9, 15, 4, ink);
const shoe =
  p(
    "M-20 14 L-20 -10 Q-6 0 9 -9 L12 -15 Q15 -20 20 -16 L32 -6 Q53 -5 53 12 L49 17Z",
    white,
  ) +
  p("M-20 11 L-20 -2 Q-8 -2 -2 12Z", orange, ink, 2.3) +
  p("M-6 10 L6 0 L12 0 L1 11 M6 11 L17 2 L22 3 L13 11", ink, ink, 1) +
  p("M10 -7 l10 -5 M17 -3 l9 -5 M32 10 Q32 0 41 -4", "none", ink, 2.5) +
  p(
    "M-21 10 Q18 13 51 9 Q56 9 53 16 Q51 22.5 39 22.5 H-17 Q-23 22.5 -22 17Z",
    white,
  ) +
  p("M-21 16 H32 Q45 16 53 13", "none", ink, 1.8);
const drop =
  p("M0 -11 C-2 -5 -13 6 -3 10 C9 14 10 2 0 -11Z", lav, ink, 2) +
  ellipse(-2, 5, 1.6, 2, white);
const parts = {
  body: rays(ink),
  cuff,
  relaxed,
  fist,
  palm,
  tap,
  heel,
  shoe,
  drop,
  smile: p("M-20 13 Q-3 39 21 12 M-23 16 l7 -6", "none", white, 3.8),
  grin:
    p("M-22 10 Q0 15 22 10 Q19 32 0 32 Q-18 32 -22 10Z", white, white, 2) +
    p("M-14 27 Q0 16 14 27 Q0 39 -14 27Z", orange, ink, 2),
  smirk: p("M-13 16 Q4 27 21 10 M17 9 l7 3", "none", white, 3.8),
  line: p("M-10 19 Q0 17 11 19", "none", white, 3.8),
  yawn: ellipse(0, 19, 6, 5, white),
  gasp: ellipse(0, 21, 10, 13, white),
  worry: p("M-15 23 Q-5 11 15 21", "none", white, 3.8),
  eye: ellipse(0, 0, 11, 18, white),
  lid: p("M-8 2 Q0 -13 8 2", "none", white, 4.3),
  brow: p("M-7 1 Q0 -3 7 0", "none", white, 3.2),
};
document.querySelector("#parts").innerHTML = Object.entries(parts)
  .map(([id, art]) => `<g id="${id}">${art}</g>`)
  .join("");

// Eye aperture, gaze, pupil radius, brow height and slope, mouth.
const acting = {
  neutral: [1, 2, 1, 6, -34, 4, "smile"],
  happy: [0, 0, 0, 6, -26, 10, "grin"],
  proud: [0, 0, 0, 6, -26, -14, "smirk"],
  focused: [0.73, 4, 1, 6, -24, -28, "line"],
  sleepy: [-1, 0, 0, 6, -22, 12, "yawn"],
  shocked: [1, 0, 0, 3.8, -37, 8, "gasp"],
  nervous: [0.94, -4, -2, 4.8, -33, 27, "worry"],
  typing: [0.84, 0, 6, 5, -29, -18, "line"],
  run: [0.86, 4, 1, 5.5, -28, -20, "smirk"],
  wave: [1, 2, 1, 6, -34, 5, "grin"],
};
function face(m, view) {
  const [open, dx, dy, r, y, angle, mouth] = acting[m];
  const side = view === 2;
  const eyes = (side ? [1] : [-1, 1])
    .map((s) => {
      const x = side ? 0 : s * 13;
      const pupil = at(
        side ? 4 : dx,
        dy,
        ellipse(0, 0, r, 1.86 * r) + ellipse(-1.7, -r, 1.8, 2.4, white),
      );
      const eye =
        open > 0
          ? at(x, -10, use("eye") + pupil, 0, 1, open)
          : at(x, -7, use("lid"), 0, 1, open < 0 ? -0.7 : 1);
      return (
        eye + at(x, y + (m === "proud" ? s * 3 : 0), use("brow"), angle * s)
      );
    })
    .join("");
  return (
    eyes +
    at(side ? 7 : 0, 0, use(mouth), 0, side ? 0.58 : 1, 1) +
    (m === "nervous" ? at(37, -13, use("drop"), -13) : "")
  );
}
function head(m = "neutral", view = 0, tilt = 0, sy = 1) {
  const shift =
    { sleepy: 7, proud: -6, typing: 9, focused: 4, shocked: -3 }[m] || 0;
  return at(
    0,
    0,
    at(0, 0, use("body"), 0, [1, 0.93, 0.69][view] / sy, sy) +
      at([0, 16, 22][view], shift, face(m, view), 0, view === 1 ? 0.91 : 1, 1),
    tilt,
  );
}

const armWidth = 16,
  legWidth = 19,
  ground = 163;
const stroke = (curve, width, color = ink) => p(curve, "none", color, width);
const rest = [85, 5, 111, 14, 106, 47, "relaxed"];

const mirror = (spec, s) =>
  spec.map((v, i) => (i < 6 && i % 2 === 0 ? v * s : v));
function arm(s, spec, root) {
  const [cx, cy, ex, ey, x, y, hand = "fist", flip = s] = spec;
  const curve = `M${root} C${cx} ${cy} ${ex} ${ey} ${x} ${y}`;
  // Local +Y follows the exact end tangent. Reflection leaves the wrist axis fixed.
  const angle = (Math.atan2(ex - x, y - ey) * 180) / Math.PI;
  return {
    curve,
    root,
    end: [x, y],
    tube: stroke(curve, armWidth),
    glove: at(x, y, use(hand) + use("cuff"), angle, flip, 1),
  };
}
function leg(s, spec, hip) {
  const [kx, ky, x, y, pitch = 0, dir = s] = spec;
  const shoePart = (id) => at(x, y, use(id), pitch, dir, 1);
  // Round the knee while keeping straight bone segments on either side.
  const mid = ([a, b], t = 0.32) => [kx + (a - kx) * t, ky + (b - ky) * t];
  const rad = (pitch * Math.PI) / 180;
  const socket = [x + 15 * Math.sin(rad), y - 15 * Math.cos(rad)];
  const curve = `M${hip} L${mid(hip)} Q${kx} ${ky} ${mid([x, y])} C${mid([x, y], 0.64)} ${socket} ${x} ${y}`;
  return {
    curve,
    root: hip,
    end: [x, y],
    art: shoePart("heel") + stroke(curve, legWidth) + shoePart("shoe"),
  };
}
function keyboard() {
  return at(
    0,
    110,
    p("M-89 -16 H89 L105 13 V24 H-105 V13Z", orange) +
      p("M-89 -16 H89 L105 13 H-105Z", white) +
      repeat(3, (i) =>
        repeat(11, (j) =>
          at((j - 5) * (15 + i), i * 8 - 9, p("M-5 0 H5", "none", ink, 5)),
        ),
      ),
  );
}
const both = (armSpec, legSpec) => ({
  left: mirror(armSpec, -1),
  right: armSpec,
  legs: [
    [-legSpec[0], legSpec[1], -legSpec[2], legSpec[3], -legSpec[4]],
    legSpec,
  ],
});
const runner = { view: 1, m: "run" };
const runKeys = [
  [
    "Contact",
    {
      ...runner,
      tilt: 11,
      left: [-69, 39, -83, 65, -122, 41],
      right: [64, 38, 107, 66, 114, 4],
      legs: [
        [-23, 98, -91, 93, 54, 1],
        [69, 75, 83, 135, -13, 1],
      ],
    },
  ],
  [
    "Down",
    {
      ...runner,
      y: 18,
      sy: 0.95,
      tilt: 15,
      left: [-80, 38, -94, 46, -115, 7],
      right: [57, 47, 99, 72, 108, 23],
      legs: [
        [-12, 96, -89, 79, 69, 1],
        [69, 75, 34, 121, 0, 1],
      ],
    },
  ],
  [
    "Passing",
    {
      ...runner,
      cross: true,
      y: 2,
      tilt: 9,
      left: [-87, 26, -122, 71, -119, 31],
      right: [65, 47, 92, 72, 116, 49],
      legs: [
        [57, 98, -58, 95, 49, 1],
        [18, 96, 10, 137, 0, 1],
      ],
    },
  ],
  [
    "Up",
    {
      ...runner,
      y: -16,
      tilt: 13,
      left: [-92, 20, -117, 28, -128, -17],
      right: [58, 43, 94, 76, 123, 45],
      legs: [
        [-30, 96, -78, 116, 32, 1],
        [77, 60, 46, 108, 24, 1],
      ],
      air: 24,
    },
  ],
].map(([, pose]) => pose);
const jumpKeys = [
  [
    "Anticipation",
    {
      ...both([85, 27, 111, 33, 123, -4], [72, 70, 42, 106, 0]),
      m: "focused",
      y: 33,
      sy: 0.86,
    },
  ],
  [
    "Take-off",
    {
      ...both([93, 29, 107, -25, 108, -65], [31, 100, 35, 151, 19]),
      m: "wave",
      y: -29,
      sy: 1.09,
    },
  ],
  [
    "Apex",
    {
      ...both([81, 18, 102, -23, 103, -62, "palm"], [76, 58, 59, 95, -15]),
      m: "happy",
      y: -64,
      tilt: -7,
      air: 45,
    },
  ],
  [
    "Landing",
    {
      ...both([83, 10, 102, 40, 115, 57, "palm"], [80, 64, 53, 100, 0]),
      m: "focused",
      y: 39,
      sy: 0.82,
    },
  ],
].map(([, pose]) => pose);
const [waveKey, typeKey, cheerKey] = [
  [
    "Wave",
    { tilt: -9, m: "wave", right: [86, 50, 120, 28, 117, -28, "palm", -1] },
  ],
  [
    "Typing",
    {
      m: "typing",
      keys: true,
      left: [-132, 7, -103, 43, -60, 78, "tap"],
      right: [132, 7, 103, 42, 60, 74, "tap"],
    },
  ],
  [
    "Celebration",
    {
      ...both([85, 16, 103, -44, 107, -81], [39, 95, 51, 139, 0]),
      tilt: 7,
      m: "happy",
    },
  ],
].map(([, pose]) => pose);

// Clip time is in fractional 60 Hz frames. Shape-preserving Hermite tangents
// carry speed through passing poses and flatten only at actual reversals.
const fps = 60,
  wrap = (v, n) => ((v % n) + n) % n,
  sin = (t) => Math.sin(2 * Math.PI * t);
const mix = (a, b, u) => a + (b - a) * u;
function ease(t, a, b) {
  const u = Math.min(1, Math.max(0, (t - a) / (b - a)));
  return u * u * (3 - 2 * u);
}
function track(t, rows) {
  let i = 0;
  while (i < rows.length - 2 && t > rows[i + 1][0]) i++;
  const a = rows[i],
    b = rows[i + 1],
    h = b[0] - a[0],
    u = Math.max(0, Math.min(1, (t - a[0]) / h));
  return a.slice(1).map((v, j) => {
    const k = j + 1;
    function tangent(n) {
      const l = rows[n - 1],
        c = rows[n],
        r = rows[n + 1];
      if (!l || !r) return 0;
      const x = (c[k] - l[k]) / (c[0] - l[0]),
        y = (r[k] - c[k]) / (r[0] - c[0]);
      return x * y > 0 ? (2 * x * y) / (x + y) : 0;
    }
    return (
      mix(v, b[k], u * u * (3 - 2 * u)) +
      h * u * (1 - u) * ((1 - u) * tangent(i) - u * tangent(i + 1))
    );
  });
}
function cycle(t, n, rows) {
  const last = rows.at(-1);
  return track(wrap(t, n), [
    [last[0] - n, ...last.slice(1)],
    ...rows,
    ...rows.slice(0, 2).map(([f, ...v]) => [f + n, ...v]),
  ]);
}
const blink = (t, ...beats) =>
  Math.max(
    ...beats.map((f) => ease(t, f - 4, f) * (1 - ease(t, f + 1, f + 7))),
  );
const fade = (art, u) =>
  u <= 0 ? "" : u >= 1 ? art : '<g opacity="' + u + '">' + art + "</g>";
const blend = (a, b, u) => (a === b ? a : fade(a, 1 - u) + fade(b, u));
const shifts = { sleepy: 7, proud: -6, typing: 9, focused: 4, shocked: -3 };
function animatedHead({
  m = "neutral",
  next = m,
  u = 0,
  blink = 0,
  view = 0,
  tilt = 0,
  sy = 1,
  ripple = 0,
}) {
  const A = acting[m],
    B = acting[next],
    v = (a, b) => mix(a, b, u);
  const [, dx, dy, r, y, angle] = A.map((a, i) => (i < 6 ? v(a, B[i]) : a));
  const opening = v(Math.max(0, A[0]), Math.max(0, B[0])) * (1 - blink);
  const lid = v(A[0] < 0 ? -0.7 : 1, B[0] < 0 ? -0.7 : 1);
  const eyes = [-1, 1]
    .map((s) => {
      const x = s * 13;
      const pupil = at(
        dx,
        dy,
        ellipse(0, 0, r, 1.86 * r) + ellipse(-1.7, -r, 1.8, 2.4, white),
      );
      return (
        blend(
          at(x, -7, use("lid"), 0, 1, lid),
          at(x, -10, use("eye") + pupil, 0, 1, opening),
          ease(opening, 0, 0.19),
        ) +
        at(
          x,
          y + s * v(m === "proud" ? 3 : 0, next === "proud" ? 3 : 0),
          use("brow"),
          angle * s,
        )
      );
    })
    .join("");
  const mouth = blend(use(A[6]), use(B[6]), u);
  const dropAmount = v(+(m === "nervous"), +(next === "nervous"));
  const features = eyes + mouth + at(37, -13, use("drop"), -13, dropAmount);
  const width = [1, 0.93, 0.69][view] / sy;
  return group(
    "rotate(" + tilt + ")",
    at(0, 0, use("body"), ripple, width, sy) +
      at(
        view ? 16 : 0,
        v(shifts[m] || 0, shifts[next] || 0),
        features,
        0,
        view ? 0.91 : 1,
        1,
      ),
  );
}

// All limb coordinates are body-local. The camera follows the root in gait
// clips. World travel remains available to a story card via pose.travel.
function poseRig(pose) {
  const {
    x = 0,
    y = 0,
    view = 0,
    left,
    right,
    legs,
    keys = false,
    air = 0,
    cross = 0,
    hips,
    shoulders,
  } = pose;
  const arms = [-1, 1].map((s, i) => {
    const spec = (i ? right : left) || mirror(rest, s);
    const root = shoulders?.[i] || [view ? 32 * s - 10 : 42 * s, 8];
    const a = arm(s, spec, root);
    if (spec[8])
      a.glove = blend(
        a.glove,
        arm(s, [...spec.slice(0, 6), spec[8], spec[7]], root).glove,
        spec[9],
      );
    return a;
  });
  const feet = [-1, 1].map((s, i) =>
    leg(
      s,
      legs?.[i] || [s * 31, 96, s * 36 - x, 139 - y, 0],
      hips?.[i] || [s * (view ? 15 : 20), 39],
    ),
  );
  const back =
    arms.map((a) => a.tube).join("") +
    feet[0].art +
    fade(stroke(feet[1].curve, legWidth + 6, "#fff9ea"), cross) +
    feet[1].art;
  return at(
    x,
    y,
    back +
      animatedHead(pose) +
      (keys ? at(-x, -y, keyboard()) : "") +
      arms.map((a) => a.glove).join(""),
  );
}
function idle(t) {
  const b = sin(t / 180),
    s = sin(t / 360),
    trail = sin((t - 9) / 180);
  const hand = (i) =>
    mirror(
      [85, 5, 111 + trail * 2, 14, 106 + 2 * trail, 47 - 2 * trail, "relaxed"],
      i,
    );
  return {
    x: 3 * s,
    y: -3 * b,
    sy: 1 + 0.019 * b,
    tilt: 2 * s,
    ripple: trail,
    left: hand(-1),
    right: hand(1),
    blink: blink(t, 88, 241, 258),
  };
}

// Contact is solved in world space. Roll about the heel or toe, then
// subtract camera travel. The outsole extends 24 units below the ankle.
// The last two quadratic segments of the sole determine the contact
// point. Integrate its vertical radius for rolling without lateral slip.
function soleRadius(a) {
  const c = Math.cos(a),
    d = Math.sin(a);
  const [x, y, dx, dy, ex, ey] =
    a < 0 ? [-17, 22.5, -12, 0, 7, -5.5] : [39, 22.5, 24, 0, -10, -6.5];
  const t = Math.min(
    1,
    Math.max(0, -(dx * d + dy * c) / (2 * (ex * d + ey * c))),
  );
  return 1.5 + (x + t * (dx + t * ex)) * d + (y + t * (dy + t * ey)) * c;
}
function plant(anchor, pitch) {
  const a = (pitch * Math.PI) / 180,
    r = soleRadius(a);
  const roll = (a * (24 + 4 * soleRadius(a / 2) + r)) / 6;
  return [anchor + roll, ground - r];
}
function run(t) {
  const f = t % 20,
    times = [0, 6, 26 / 3, 15];
  const [y, sy, tilt, air, ...hands] = cycle(
    f,
    20,
    runKeys.map((k, i) => [
      times[i],
      k.y || 0,
      k.sy || 1,
      k.tilt,
      k.air || 0,
      ...k.left,
      ...k.right,
    ]),
  );
  function stride(q) {
    const [kx, ky, pitch] = cycle(q, 40, [
      ...runKeys.map((k, i) => [
        times[i],
        ...k.legs[i === 3 ? 0 : 1].slice(0, 2),
        k.legs[i === 3 ? 0 : 1][4],
      ]),
      ...runKeys.map((k, i) => [
        20 + times[i],
        ...k.legs[i === 3 ? 1 : 0].slice(0, 2),
        k.legs[i === 3 ? 1 : 0][4],
      ]),
    ]);
    const speed = 9,
      start = 88;
    const [ax, ay] = plant(start - speed * q, pitch);
    if (q <= 10) return [kx, ky, ax, ay - y, pitch, 1];
    const [xx, yy] = track(q, [
      [9, 7, 139],
      [
        10,
        ...plant(
          -2,
          cycle(10, 40, [
            [0, -13],
            [6, 0],
            [26 / 3, 0],
            [15, 32],
            [20, 54],
          ])[0],
        ),
      ],
      [15, -78, 100],
      [20, -91, 93],
      [26, -89, 97],
      [29, -58, 97],
      [35, 46, 92],
      [38, 87, 115],
      [40, ...plant(start, -13)],
      [42, 61, 139],
    ]);
    return [kx, ky, xx, Math.min(yy, ay) - y, pitch, 1];
  }
  const swap = ease(f, 9, 15),
    hip = mix(15, -15, swap);
  const a = stride(t),
    b = stride(wrap(t + 20, 40));
  // Change depth order in flight, while the shoes are separated.
  const pair = t < 15 || t >= 35 ? [b, a] : [a, b];
  const h = f < 15 ? hip : -hip;
  return {
    ...runner,
    y,
    sy,
    tilt,
    air,
    travel: 9 * t,
    hips: [
      [-h, 39],
      [h, 39],
    ],
    legs: pair,
    left: hands.slice(0, 6),
    right: hands.slice(6),
    cross: ease(f, 6, 9) * (1 - ease(f, 9, 12)),
    ripple: sin((f - 2) / 20) * 1.6,
  };
}

// Support, compression, release and recovery share a foot constraint.
// Lift is the distance between the lowest point of the shoe and the floor.
function airborne(kx, ky, spread, pitch, lift, y) {
  const [x, h] = plant(spread, pitch);
  return [-1, 1].map((s) => [s * kx, ky, s * x, h - lift - y, s * pitch]);
}
// Interpolate the cuff direction on an unwrapped arc. Cartesian handles
// can otherwise pass through the wrist and flip a glove in one frame.
function wristArc(hand, degrees) {
  const [a, b, c, d, x, y] = hand;
  const length = Math.max(23, Math.hypot(c - x, d - y)),
    angle = (degrees * Math.PI) / 180;
  return [
    a,
    b,
    x + length * Math.sin(angle),
    y - length * Math.cos(angle),
    x,
    y,
  ];
}
function jump(t) {
  const [down, launch, top, land] = jumpKeys;
  const body = (f, k, lift) => [
    f,
    k.y,
    k.sy ?? 1,
    k.tilt || 0,
    ...k.legs[1].slice(0, 2),
    k.legs[1][4],
    lift,
  ];
  const [y, sy, tilt, kx, ky, pitch, lift] = cycle(t, 150, [
    [0, 0, 1, 0, 31, 96, 0, 0],
    [13, -4, 1.025, -3, 29, 98, 0, 0],
    body(31, down, 0),
    [35, 29, 0.88, 0, 69, 73, 0, 0],
    [41, -11, 1.12, 2, 32, 99, 9, 0],
    body(45, launch, 5.5),
    [52, -52, 1.035, -3, 59, 76, 2, 43],
    body(62, top, 112),
    [72, -52, 0.98, -5, 70, 63, -12, 83],
    [82, -9, 1.085, 2, 35, 94, 0, 0],
    body(88, land, 0),
    [94, 21, 0.92, 3, 60, 80, 0, 0],
    [104, -5, 1.03, -2, 28, 100, 0, 0],
    [118, 2, 0.99, 1, 35, 93, 0, 0],
    [137, -1, 1.006, 0, 31, 96, 0, 0],
  ]);
  const hand = cycle(t, 150, [
    [0, ...rest.slice(0, 6)],
    [15, 82, 3, 110, 13, 102, 41],
    [32, ...down.right],
    [38, 88, 35, 115, 45, 135, 18],
    [46, ...launch.right],
    [53, 87, 19, 108, -35, 105, -78],
    [62, ...top.right.slice(0, 6)],
    [76, 91, 15, 111, -8, 128, -32],
    [84, 89, 8, 119, 21, 136, 22],
    [90, ...land.right.slice(0, 6)],
    [100, 86, 6, 115, 18, 118, 35],
    [113, 85, 4, 108, 16, 101, 51],
    [132, ...rest.slice(0, 6)],
  ]);
  const opening = ease(t, 46, 54) * (1 - ease(t, 97, 112));
  const [angle] = cycle(t, 150, [
    [0, 8.62],
    [14, 15],
    [23, -72],
    [32, -162],
    [38, -144],
    [46, -181],
    [54, -185],
    [62, -181.47],
    [76, -145],
    [85, -91],
    [90, -37.4],
    [104, -4],
    [115, 13],
  ]);
  const glove = (s) => [
    ...mirror(wristArc(hand, angle), s),
    "fist",
    s,
    "palm",
    opening,
  ];
  const faces = transition(t, [
    [17, 28, "focused"],
    [36, 44, "wave"],
    [48, 57, "happy"],
    [77, 85, "focused"],
    [94, 106, "neutral"],
  ]);
  return {
    y,
    sy,
    tilt,
    ...faces,
    blink: blink(t, 89, 125),
    air: lift * 0.44,
    legs: airborne(
      kx,
      ky,
      42 + 24 * ease(t, 49, 62) * (1 - ease(t, 66, 81)),
      pitch,
      lift,
      y,
    ),
    left: glove(-1),
    right: glove(1),
    ripple: track(t, [
      [0, 0],
      [33, -2],
      [46, 4],
      [65, -1],
      [88, 3],
      [99, -2],
      [123, 0],
    ])[0],
  };
}
function transition(t, beats, m = "neutral") {
  for (const [a, b, next] of beats) {
    if (t < a) break;
    if (t < b) return { m, next, u: ease(t, a, b) };
    m = next;
  }
  return { m };
}
function wave(t) {
  const [raise, sweep] = cycle(t, 204, [
    [0, 0, 0],
    [15, -0.09, 0],
    [37, 1, 0],
    [49, 1, -1],
    [65, 1, 1],
    [80, 1, -0.9],
    [95, 1, 0.82],
    [110, 1, -0.68],
    [126, 1, 0.38],
    [139, 1, 0],
    [165, 0, 0],
    [177, 0.035, 0],
  ]);
  const [cx, cy, ex, ey, x, y] = waveKey.right;
  const base = cycle(t, 204, [
    [0, ...rest.slice(0, 6)],
    [15, 83, 7, 106, 23, 99, 57],
    [26, 90, 35, 124, 44, 143, 15],
    [37, cx, cy, ex, ey, x, y],
    [48, 85, 46, 119, 23, 116, -36],
    [139, cx, cy, ex, ey, x, y],
    [153, 90, 35, 124, 44, 144, 11],
    [165, ...rest.slice(0, 6)],
    [177, 84, 4, 108, 13, 102, 44],
  ]);
  const lag = sin((t - 46) / 30) * ease(t, 39, 51) * (1 - ease(t, 110, 137));
  base[2] += sweep * 5 - lag * 5;
  base[3] -= sweep * 5;
  base[4] += sweep * 17;
  base[5] += sweep * 4;
  return {
    ...transition(t, [
      [17, 36, "wave"],
      [140, 170, "neutral"],
    ]),
    blink: blink(t, 21, 121, 184),
    x: -5 * raise,
    y: 3 * sin(t / 102) - 2 * raise,
    tilt: -9 * raise + 2 * sweep,
    sy: 1 + 0.015 * raise,
    ripple: lag,
    left: mirror([85, 5, 111, 14, 106 + 4 * raise, 47, "relaxed"], -1),
    right: [
      ...(t < 37 || t > 139
        ? wristArc(
            base,
            cycle(t, 204, [
              [0, 8.62],
              [15, 12],
              [26, -96],
              [37, -183.066],
              [139, -183.066],
              [153, -92],
              [165, 8.62],
              [177, 14],
            ])[0],
          )
        : base),
      "relaxed",
      -1,
      "palm",
      ease(t, 18, 32) * (1 - ease(t, 144, 162)),
    ],
  };
}
function typing(t) {
  const strikes = [
    5, 14, 21, 28, 38, 46, 56, 76, 85, 92, 103, 110, 119, 128, 151, 160, 169,
    177,
  ];
  const tap = (spec, i) => {
    const [cx, cy, ex, ey, x, y] = spec;
    const press = Math.max(
      ...strikes
        .filter((_, j) => j % 2 === i)
        .map((f) => ease(t, f - 6, f) * (1 - ease(t, f + 1, f + 9))),
    );
    const reach = sin(t / 96 + i * 0.5);
    return [
      cx,
      cy,
      ex + reach * 10,
      ey - 8 + press * 10,
      x + reach * 14,
      y - 17 + press * 18,
      "tap",
    ];
  };
  const look = ease(t, 56, 66) * (1 - ease(t, 69, 79));
  return {
    keys: true,
    ...transition(
      t,
      [
        [57, 66, "neutral"],
        [69, 78, "typing"],
      ],
      "typing",
    ),
    blink: blink(t, 61, 141),
    y: 1.6 * sin(t / 16) - 5 * look,
    tilt: 2 * sin(t / 96) - 4 * look,
    sy: 1 + 0.01 * sin(t / 48),
    left: tap(typeKey.left, 0),
    right: tap(typeKey.right, 1),
  };
}
function celebration(t) {
  const [y, sy, tilt, lift, bend] = cycle(t, 144, [
    [0, 0, 1, 1, 0, 0],
    [15, 21, 0.88, -5, 0, 1],
    [21, -5, 1.08, 2, 0, 0],
    [32, -31, 1, 8, 42, 0.44],
    [43, -4, 1.05, 0, 0, 0],
    [48, 17, 0.91, -4, 0, 1],
    [54, -6, 1.08, -7, 0, 0],
    [67, -40, 1, -10, 53, 0.6],
    [80, -4, 1.06, 1, 0, 0],
    [85, 22, 0.88, 5, 0, 1],
    [95, -4, 1.02, 7, 0, 0],
    [109, 0, 1, 7, 0, 0],
    [126, 4, 0.98, -2, 0, 0.21],
  ]);
  const hand = (s) => [
    ...mirror(
      cycle(t - s, 144, [
        [0, 82, 25, 108, 38, 115, 8],
        [16, 80, 33, 105, 48, 119, 32],
        [25, ...cheerKey.right],
        [35, 84, 14, 104, -48, 108, -88],
        [49, 84, 19, 115, -10, 131, -34],
        [60, ...cheerKey.right],
        [70, 83, 12, 102, -47, 104, -91],
        [86, 86, 18, 109, -14, 126, -46],
        [99, ...cheerKey.right],
        [111, 85, 15, 103, -40, 108, -78],
        [130, 85, 32, 114, 32, 128, -7],
      ]),
      s,
    ),
    "fist",
  ];
  return {
    ...transition(t, [
      [14, 25, "happy"],
      [110, 129, "neutral"],
    ]),
    y,
    sy,
    tilt,
    air: lift * 0.65,
    legs: airborne(39 + 32 * bend, 95 - 24 * bend, 51 + lift * 0.2, 0, lift, y),
    left: hand(-1),
    right: hand(1),
    ripple: 2 * sin(t / 36),
  };
}
const clips = { idle, run, jump, wave, typing, celebration };
const lengths = {
  idle: 360,
  run: 40,
  jump: 150,
  wave: 204,
  typing: 192,
  celebration: 144,
};
function sample(name, frame) {
  return clips[name](wrap(frame, lengths[name]));
}

// Card timelines are pure seeks in seconds. Only the changing rig is re-drawn.
const K = ink,
  C = "#fff4d7",
  Y = yellow,
  L = lav,
  O = orange;
const fmt = (n) => n.toLocaleString("en-US"),
  date = (v) =>
    new Date(v).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      timeZone: "UTC",
    });
const span = (s) => date(s.first) + " – " + date(s.last),
  hour = (s) => (s.favHour % 12 || 12) + (s.favHour >= 12 ? " pm" : " am");
const esc = (v) => String(v).replaceAll("&", "&amp;").replaceAll("<", "&lt;");
const rect = (x, y, w, h, c, r = 0, line = 0) =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c}" rx="${r}" stroke="${K}" stroke-width="${line}"/>`;
const line = (d, c = K, w = 2) => p(d, "none", c, w);
const font = (z, c, width, anchor) =>
  `font-family="${width ? "Archivo, Arial Black" : "Space Grotesk"}, Arial,sans-serif" font-weight="${width ? 900 : 700}" font-size="${z}" letter-spacing="${-z * (width ? 0.058 : 0.032)}" fill="${c}" text-anchor="${anchor}" ${width ? `textLength="${width}" lengthAdjust="spacingAndGlyphs"` : ""}`;
const label = (x, y, str, z = 19, c = K, w = 0, a = "middle") =>
  `<text x="${x}" y="${y}" ${font(z, c, w, a)}>${esc(str)}</text>`;
const sparkle = (x, y, r, c = Y) =>
  at(
    x,
    y,
    p("M0 -24 Q2 -2 19 0 Q2 2 0 24 Q-2 2 -19 0 Q-2 -2 0 -24Z", c, K, 2),
    0,
    r / 24,
  );
const checker = (c, size = 12, n = 36) =>
  repeat(n, (i) => rect(i * size, (i % 2) * size, size + 0.2, size + 0.2, c));
const clamp = (u) => Math.max(0, Math.min(1, u));
const out = (t, d = 0, len = 0.74) => 1 - (1 - clamp((t - d) / len)) ** 6;
const tr = (x, y, r = 0, s = 1, sy = s) =>
  `translate(${x} ${y}) rotate(${r}) scale(${s} ${sy})`;
function stage(bg, duration) {
  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  svg.setAttribute("viewBox", "0 0 360 640");
  svg.setAttribute("class", "scene");
  svg.style.background = bg;
  const jobs = [];
  function bind(fn) {
    return `data-job="${jobs.push(fn) - 1}"`;
  }
  function move(art, fn) {
    return `<g ${bind((el, t) => el.setAttribute("transform", fn(t)))}>${art}</g>`;
  }
  function enter(art, d = 0, x = 0, y = 26, zoom = 0.96) {
    return `<g ${bind((el, t) => {
      const k = 1 - out(t, d, 0.8);
      el.setAttribute("opacity", clamp((t - d) * 8));
      el.setAttribute(
        "transform",
        tr(x * k + 180 * (1 - zoom) * k, y * k, 0, 1 - (1 - zoom) * k),
      );
    })}>${art}</g>`;
  }
  function title(y, str, z, w, c = K, d = 0, x = 180) {
    return (
      `<text x="${x}" y="${y}" ${font(z, c, w, "middle")}>` +
      str
        .split(" ")
        .map((word, i) => {
          const start = d + i * 0.095;
          return `<tspan ${bind((el, t) => {
            // Relative offsets preserve a single centred SVG text chunk.
            const rise = (a) => z * 0.52 * (1 - out(t, a, 0.64));
            el.setAttribute("dy", rise(start) - (i ? rise(start - 0.095) : 0));
            el.setAttribute("opacity", clamp((t - start) * 10));
          })}>${esc(word)}</tspan>`;
        })
        .join(" ") +
      "</text>"
    );
  }
  function count(x, y, n, z, w, c = K, d = 0.45, prefix = "") {
    const end = prefix + fmt(n);
    return enter(
      `<text x="${x}" y="${y}" ${font(z, c, 0, "middle")} style="font-family:Archivo,Arial Black,Arial,sans-serif;font-weight:900;letter-spacing:-.06em;font-variant-numeric:tabular-nums" ${bind(
        (el, t) => {
          const value =
            prefix +
            fmt(Math.round(n * (1 - (1 - clamp((t - d) / 1.55)) ** 3)));
          if (el.textContent !== value) {
            el.textContent = value;
            el.setAttribute("textLength", (w * value.length) / end.length);
            el.setAttribute("lengthAdjust", "spacingAndGlyphs");
          }
        },
      )}></text>`,
      d,
      0,
      52,
      0.91,
    );
  }
  function stars(points, d = 0.2) {
    return points
      .map(([x, y, r, c], i) =>
        move(sparkle(0, 0, r, c), (t) =>
          tr(
            x,
            y + 3 * sin(t / 3 + i * 0.3),
            9 * sin(t / 4 + i * 0.3),
            out(t, d + i * 0.12) * (0.94 + 0.09 * sin(t / 2 + i * 0.3)),
          ),
        ),
      )
      .join("");
  }
  function actor(clip, x, y, size, d = 0.25, prop = null) {
    return `<g ${bind((el, t) => {
      const f = Math.max(0, t - d) * fps;
      const pose = typeof clip === "function" ? clip(f) : sample(clip, f);
      const k = out(t, d, 0.9);
      el.setAttribute(
        "transform",
        tr(x, y + (1 - k) * 105, 0, size * (0.8 + 0.2 * k)),
      );
      el.setAttribute("opacity", clamp((t - d) * 6));
      el.innerHTML =
        ellipse(0, 164, 88 - (pose.air || 0) * 0.4, 9, "#17161035") +
        poseRig(pose) +
        (prop ? prop(pose, f) : "");
    })}></g>`;
  }
  function finish(art) {
    svg.innerHTML = art;
    const updates = Array.from(svg.querySelectorAll("[data-job]"), (el) =>
      jobs[el.dataset.job].bind(null, el),
    );
    function seek(t) {
      for (const update of updates) update(t);
    }
    seek(0);
    return { svg, duration, seek };
  }
  return { move, enter, title, count, stars, actor, finish };
}
function tape(move, y, c, angle) {
  return at(
    180,
    y,
    rect(-280, -15, 560, 30, c) +
      move(checker(K, 15, 40), (t) => tr(-270 - wrap(t * 30, 30), -15)),
    angle,
  );
}
function yearSeal(move, s, x, y, delay) {
  return move(seal + label(0, 11, s.last.slice(0, 4), 33, K, 82), (t) =>
    tr(
      x,
      y + 2 * sin(t / 3),
      -12 + 2 * sin(t / 4) + 55 * (1 - out(t, delay)),
      0.74 * out(t, delay),
    ),
  );
}
function intro(s) {
  const { move, enter, title, stars, actor, finish } = stage(O, 5.6);
  return finish(
    move(ellipse(0, 0, 248, 172, C), (t) =>
      tr(181, 484 + 8 * sin(t / 6), -12, 1 + 0.07 * sin(t / 8)),
    ) +
      tape(move, 532, Y, -10) +
      title(92, "Claude Code", 49, 301) +
      title(161, "Wrapped", 73, 310, C, 0.25) +
      stars([
        [43, 242, 24, C],
        [313, 365, 15, Y],
        [66, 435, 13, Y],
        [75, 204, 9, K],
      ]) +
      actor("wave", 165, 335, 1.07, 0.33) +
      yearSeal(move, s, 286, 238, 0.85) +
      enter(label(180, 609, span(s), 21), 1.25),
  );
}
function prompts(s) {
  const { move, enter, title, count, stars, actor, finish } = stage(L, 6.5);
  return finish(
    move(
      p(
        "M49 39H311Q339 39 339 67V248Q339 276 311 276H223L168 316L178 276H49Q21 276 21 248V67Q21 39 49 39Z",
        C,
        K,
        2.5,
      ),
      (t) => tr(0, -12 * (1 - out(t)), 0, 1, 0.92 + 0.08 * out(t)),
    ) +
      title(96, "You sent", 39, 164) +
      count(180, 190, s.prompts, 99, 275, O) +
      title(244, "prompts", 51, 203, K, 0.78) +
      stars(
        [
          [48, 357, 22, Y],
          [306, 393, 15, C],
          [285, 348, 8, K],
        ],
        0.76,
      ) +
      actor("typing", 180, 404, 0.83, 0.62) +
      enter(
        label(180, 581, fmt(s.perDay) + " per active day", 25) +
          label(180, 610, fmt(s.activeDays) + " active days", 17),
        1.62,
      ),
  );
}
function streak(s) {
  const { move, enter, title, count, actor, finish } = stage(Y, 6.7);
  return finish(
    at(
      180,
      434,
      rect(-260, -72, 520, 144, O) +
        repeat(4, (i) => line("M-260 " + (i * 48 - 72) + "h520", C, 3)) +
        move(
          repeat(10, (i) => rect(i * 64, 19, 36, 4, C)),
          (t) => tr(-270 - wrap(t * 386.64, 64), 0),
        ),
      -10,
    ) +
      title(72, "Your longest streak", 31, 278) +
      count(180, 220, s.streak, 176, 216, K, 0.22) +
      title(269, "days in a row", 41, 245, K, 0.6) +
      enter(
        at(
          300,
          298,
          line("M0 139V0", K, 4) +
            rect(0, 0, 60, 40, C) +
            checker(K, 10, 6) +
            at(0, 20, checker(K, 10, 6)),
          6,
        ),
        1.1,
      ) +
      actor("run", 150, 365, 0.716, 0.35) +
      enter(
        label(180, 566, "Busiest day · " + date(s.busiestDay), 19) +
          label(180, 609, fmt(s.busiestDayPrompts) + " prompts", 34, K, 215),
        1.85,
      ),
  );
}
function projects(s) {
  const { enter, title, actor, stars, finish } = stage(C, 7);
  const folder = (v, i) =>
    enter(
      at(
        21,
        334 + i * 90,
        p(
          "M0 10Q0 0 10 0H83L102 15H308Q318 15 318 25V110H0Z",
          [O, L, Y][i],
          K,
          2.4,
        ) +
          label(21, 65, i + 1, 20) +
          label(
            47,
            66,
            v.name,
            27,
            K,
            Math.min(165, v.name.length * 14 + 10),
            "start",
          ) +
          label(296, 66, fmt(v.prompts), 25, K, 0, "end"),
      ),
      1 + i * 0.34,
      -65,
      32,
      1,
    );
  return finish(
    title(78, "Top projects", 48, 288) +
      enter(label(180, 111, "Ranked by prompts", 19), 0.37) +
      stars([
        [52, 188, 21, Y],
        [308, 211, 15, O],
        [94, 248, 9, L],
      ]) +
      actor("celebration", 180, 234, 0.64, 0.65) +
      s.projects.slice(0, 3).map(folder).join(""),
  );
}

// Accessories follow the head. Custom gestures use the rig's wrist tangent.
function helmet(q, f) {
  return at(
    q.x || 0,
    q.y || 0,
    p("M-61 -61A61 52 0 0 1 61 -61Z", Y) +
      p("M-11 -65L-14 -113Q0 -119 14 -113L11 -65Z", Y) +
      rect(-73, -68, 146, 15, Y, 7, 3) +
      line("M-43 -82q4 -10 15 -15", white, 5),
    q.tilt,
    out(f, 6, 36),
  );
}
function personality(s) {
  const { move, enter, title, stars, actor, finish } = stage(L, 7);
  const words = s.personality.split(" "),
    last = words.pop();
  return finish(
    move(rays(Y), (t) => tr(180, 302, t * 4, 1.72 + 0.06 * sin(t / 4))) +
      title(77, words.join(" "), 46, 279) +
      title(141, last, 72, 255, K, 0.23) +
      stars([
        [37, 204, 16, C],
        [313, 355, 19, C],
        [304, 385, 8, K],
      ]) +
      actor(
        (f) => ({
          ...idle(f),
          ...transition(f, [
            [25, 47, "proud"],
            [141, 163, "wave"],
          ]),
        }),
        180,
        282,
        0.84,
        0.38,
        s.personality.endsWith("Builder") ? helmet : null,
      ) +
      repeat(24, (i) =>
        move(
          rect(
            0,
            (-79 * s.hours[i]) / s.hours[s.favHour],
            9,
            (79 * s.hours[i]) / s.hours[s.favHour],
            i === s.favHour ? O : K,
            3,
          ),
          (t) => tr(31 + i * 12.6, 510, 0, 1, out(t, 1 + i * 0.046)),
        ),
      ) +
      enter(
        label(180, 562, "Peak hour · " + hour(s), 30, K, 231) +
          label(
            180,
            598,
            fmt(s.hours[s.favHour]) + " prompts in that hour",
            18,
          ),
        2,
      ),
  );
}
function lines(s) {
  const { move, enter, title, count, stars, actor, finish } = stage(O, 6.6);
  return finish(
    title(78, "Claude wrote", 42, 259) +
      count(180, 180, s.linesWritten, 96, 309, C, 0.32) +
      title(233, "lines", 58, 151, K, 0.65) +
      repeat(5, (i) =>
        move(
          rect(-133, -13, 266, 26, i % 2 ? Y : C, 3, 2.5) +
            line("M-120 0h16m9 0h45m9 0h13m9 0h64m9 0h23", K, 5),
          (t) => tr(180, 513 - i * 23, 0, out(t, 0.53 + i * 0.16), 1),
        ),
      ) +
      actor(
        (f) => ({
          ...idle(f),
          ...transition(f, [
            [14, 31, "focused"],
            [68, 90, "happy"],
          ]),
          right: [82, 29, 120, 13, 120, -18 + 6 * sin(f / 80), "fist"],
        }),
        180,
        322,
        0.54,
        0.68,
        helmet,
      ) +
      stars([
        [70, 304, 17, Y],
        [285, 366, 24, C],
      ]) +
      enter(
        label(180, 589, fmt(s.filesTouched) + " files touched", 29, K, 251),
        1.94,
      ),
  );
}
const genres = {
  md: "Plan-core",
  tsx: "React Rock",
  html: "Markup Soul",
  py: "Snake Jazz",
  mjs: "Node Wave",
  ts: "Typed Punk",
  js: "Script Pop",
  css: "Style House",
  json: "Data Ambient",
  sh: "Shell Metal",
};
const genre = (ext) => genres[ext] || ext.toUpperCase() + " Indie";
function treemap(items, x, y, w, h) {
  if (items.length < 2) return items.map((v) => ({ ...v, x, y, w, h }));
  const f = items[0].n / items.reduce((a, v) => a + v.n, 0);
  return w >= h
    ? [
        { ...items[0], x, y, w: w * f, h },
        ...treemap(items.slice(1), x + w * f, y, w - w * f, h),
      ]
    : [
        { ...items[0], x, y, w, h: h * f },
        ...treemap(items.slice(1), x, y + h * f, w, h - h * f),
      ];
}
function phones(q) {
  return at(
    q.x || 0,
    q.y || 0,
    p("M-80 -4C-86 -150 86 -150 80 -4", "none", C, 10) +
      ellipse(-80, 4, 17, 27, O, K, 3) +
      ellipse(80, 4, 17, 27, O, K, 3),
    q.tilt || 0,
  );
}
function langGenres(s) {
  const { move, enter, title, actor, stars, finish } = stage(K, 7.2);
  const tiles = treemap(
    s.languages.map(([ext, n]) => ({ ext, n })),
    22,
    132,
    316,
    322,
  );
  const bop = (f) => ({ ...idle(f * 3.2), m: "happy", tilt: 6 * sin(f / 52) });
  return finish(
    title(70, "Your top genres", 40, 290, C) +
      enter(label(180, 103, "if file types were music", 18, C), 0.3) +
      tiles
        .map((v, i) => {
          const w = v.w - 6,
            h = v.h - 6,
            z = Math.min(54, w * 0.3, h * 0.42);
          return move(
            at(
              -w / 2,
              -h / 2,
              rect(0, 0, w, h, [O, Y, L, C, O, L][i % 6], 10, 2.5) +
                label(12, z + 8, "." + v.ext, z, K, 0, "start") +
                (h > 62
                  ? label(
                      12,
                      z + 28,
                      genre(v.ext),
                      Math.min(15, w / 9),
                      K,
                      0,
                      "start",
                    )
                  : "") +
                label(
                  w - 10,
                  h - 10,
                  fmt(v.n),
                  Math.min(18, w / 5),
                  K,
                  0,
                  "end",
                ),
            ),
            (t) =>
              tr(v.x + v.w / 2, v.y + v.h / 2, 0, out(t, 0.45 + i * 0.16, 0.6)),
          );
        })
        .join("") +
      stars(
        [
          [318, 488, 16, Y],
          [44, 520, 11, O],
        ],
        1.6,
      ) +
      enter(
        p("M150 462H210L272 584H88Z", Y, "none") + ellipse(180, 584, 92, 13, Y),
        0.95,
        0,
        -20,
        1,
      ) +
      move(ellipse(0, 0, 92, 13, "#17161040"), (t) =>
        tr(180, 584, 0, 1 + 0.04 * sin(t / 0.6), 1),
      ) +
      actor(bop, 180, 512, 0.4, 1.1, phones) +
      enter(
        label(
          180,
          618,
          genre(s.languages[0][0]) + " topped your charts",
          20,
          C,
        ),
        2.1,
      ),
  );
}

const toolName = (t) => t.replace(/^chrome · /, "");
function toolLift(s) {
  const { enter, title, count, stars, actor, finish } = stage(Y, 7);
  const [[name, n], [second, m]] = s.tools;
  const A = [80, 30, 104, 22, 96, 44],
    B = [85, 16, 103, -44, 107, -81];
  function lift(f) {
    const k = ease(f, 42, 88),
      wob = k * 1.6 * sin(f / 9);
    const spec = A.map((v, i) => mix(v, B[i], k) + (i === 5 ? wob : 0));
    const y = mix(24, 0, ease(f, 30, 70)),
      legSpec = [52, 95, 51, 139 - y, 0];
    return {
      ...both([...spec, "fist"], legSpec),
      y,
      sy: mix(0.9, 1, k),
      ...transition(f, [
        [20, 34, "focused"],
        [96, 114, "proud"],
      ]),
    };
  }
  function barbell(q) {
    const [, , ex, ey, x, y] = q.right,
      len = Math.hypot(x - ex, y - ey);
    const gy = (q.y || 0) + y + (18 * (y - ey)) / len;
    const plate = (sx) =>
      rect(sx * 150 - 12, -42, 24, 84, O, 6, 3) +
      rect(sx * 176 - 8, -30, 16, 60, L, 5, 3);
    return at(0, gy, rect(-196, -4, 392, 8, K, 4) + plate(-1) + plate(1));
  }
  return finish(
    title(68, "Bash did the", 44, 258) +
      title(122, "heavy lifting", 50, 300, K, 0.2) +
      count(180, 214, n, 82, 222, K, 0.5) +
      enter(label(180, 246, "commands run", 22), 1) +
      stars(
        [
          [40, 300, 18, O],
          [322, 318, 14, C],
          [300, 272, 8, K],
        ],
        1.2,
      ) +
      actor(lift, 180, 410, 0.6, 0.55, barbell) +
      enter(
        label(
          180,
          566,
          Math.round(n / m) +
            "× more than " +
            toolName(second) +
            ", the runner-up",
          19,
          K,
          0,
        ),
        2.2,
      ) +
      enter(label(180, 598, toolName(second) + " · " + fmt(m), 17), 2.4),
  );
}

function words(s) {
  const { enter, title, actor, stars, finish } = stage(L, 6.8);
  const top = Object.entries(s.words)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 3);
  return finish(
    title(74, "You said it", 51, 259) +
      enter(label(180, 108, "Prompts containing each word", 18), 0.26) +
      top
        .map(([word, n], i) => {
          const c = i === 1 ? K : i ? Y : C;
          return enter(
            at(
              i === 1 ? 201 : 159,
              175 + i * 92,
              p(
                "M-89 -40H89A40 40 0 0 1 89 40H-37L-77 60L-68 40H-89A40 40 0 0 1 -89 -40Z",
                c,
                K,
                2.4,
              ) +
                label(-100, 14, word, 44, i === 1 ? C : K, 96, "start") +
                label(101, 13, fmt(n), 35, i === 1 ? Y : K, 0, "end"),
              i === 1 ? 5 : -5,
            ),
            0.48 + i * 0.42,
            i === 1 ? 45 : -45,
            35,
            0.87,
          );
        })
        .join("") +
      actor("wave", 166, 489, 0.73, 1.03) +
      stars(
        [
          [64, 478, 21, C],
          [300, 512, 16, Y],
        ],
        1.67,
      ),
  );
}
function interrupts(s) {
  const { move, enter, title, count, actor, stars, finish } = stage(O, 6.2);
  function stop(f) {
    const k = ease(f, 22, 48);
    return {
      ...idle(f),
      ...transition(f, [
        [20, 37, "shocked"],
        [98, 116, "focused"],
      ]),
      right: [
        88,
        20,
        111 + 15 * k,
        3,
        119,
        46 - 81 * k,
        "relaxed",
        -1,
        "palm",
        k,
      ],
    };
  }
  return finish(
    title(94, "Hold it!", 79, 263) +
      count(180, 218, s.interrupts, 135, 169, C, 0.46) +
      title(267, "interruptions", 41, 262, K, 0.74) +
      tape(move, 533, Y, 7) +
      move(
        p("M-24 -56H24L56 -24V24L24 56H-24L-56 24V-24Z", K) +
          rect(-33, -9, 66, 18, C, 3),
        (t) => tr(302, 338, 8 + 3 * sin(t / 3), 0.74 * out(t, 0.88)),
      ) +
      actor(stop, 119, 391, 0.76, 0.28) +
      stars([
        [57, 327, 20, Y],
        [287, 423, 12, C],
      ]) +
      enter(
        label(180, 593, fmt(s.rejections) + " rejections", 30, K, 222),
        1.73,
      ),
  );
}
function cost(s) {
  const { move, enter, title, count, actor, stars, finish } = stage(K, 7.5);
  const paper = p(
    "M-150 0H150V296" + repeat(15, () => "l-10 11 -10 -11") + "Z",
    C,
    "none",
  );
  return finish(
    rect(15, 35, 330, 14, L, 7) +
      at(
        180,
        42,
        move(paper, (t) => tr(0, 0, 0, 1, 0.18 + 0.82 * out(t, 0, 1.32))),
      ) +
      title(106, "Estimated cost", 35, 244, K, 0.3) +
      enter(
        repeat(
          22,
          (i) =>
            rect(51 + i * 12, 128, 7, 2, K) + rect(51 + i * 12, 247, 7, 2, K),
        ),
        0.52,
      ) +
      count(180, 222, s.cost, 95, 246, K, 0.6, "$") +
      enter(
        label(180, 285, fmt(s.tokens) + " tokens", 21) +
          label(180, 314, "At $4 per million tokens", 16),
        1.52,
      ) +
      ellipse(180, 518, 157, 155, L) +
      actor(
        (f) => ({
          ...idle(f),
          ...transition(f, [
            [18, 33, "shocked"],
            [58, 78, "nervous"],
          ]),
          tilt: -5 + sin(f / 43) * 2,
        }),
        180,
        453,
        0.92,
        0.83,
      ) +
      stars(
        [
          [74, 418, 20, Y],
          [290, 511, 17, C],
          [81, 529, 10, O],
        ],
        1.47,
      ),
  );
}
function summary(s) {
  const { move, enter, title, actor, stars, finish } = stage(C, 8);
  const facts = [
    ["Prompts", fmt(s.prompts)],
    ["Longest streak", s.streak + " days"],
    ["Lines written", fmt(s.linesWritten)],
    ["Top tool", s.tools[0][0]],
  ];
  return finish(
    move(ellipse(0, 0, 303, 207, O), (t) => tr(180, 98 + 4 * sin(t / 4), -7)) +
      title(68, "Claude Code", 38, 228) +
      title(128, "Wrapped", 61, 264, C, 0.16) +
      stars([
        [43, 203, 21, Y],
        [274, 185, 10, C],
      ]) +
      actor("jump", 151, 239, 0.51, 0.6) +
      yearSeal(move, s, 288, 261, 1.02) +
      enter(label(180, 369, s.personality, 29, K, 280), 1.12) +
      facts
        .map(([key, value], i) =>
          enter(
            at(
              30,
              410 + i * 42,
              line("M0 -23H300", K, 1.5) +
                label(0, 6, key, 19, K, 0, "start") +
                label(300, 6, value, 23, K, 0, "end"),
            ),
            1.46 + i * 0.23,
            0,
            18,
            1,
          ),
        )
        .join("") +
      tape(move, 625, O, 0) +
      enter(label(180, 586, span(s), 18), 2.5),
  );
}
const cards = [
  intro,
  prompts,
  streak,
  projects,
  personality,
  lines,
  langGenres,
  toolLift,
  words,
  interrupts,
  cost,
  summary,
];
window.WrappedCards = {
  cards,
  create: (index, stats = window.STATS) => cards[index](stats),
};
