// Mascot rig and its motion clips.
// Needs <defs id="parts"> in the page before this script.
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
