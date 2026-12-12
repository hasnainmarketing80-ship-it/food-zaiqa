/* Food Zaiqa — food drawings (SVG). No need to edit this file. */
window.ART = (() => {
  const C = { bun: "#e9a240", bunHi: "#f7c873", bunLo: "#c97d22", seed: "#fff4d8", patty: "#5b2b14", beef: "#4a2210",
    cheese: "#ffc533", lettuce: "#6cbf3c", tomato: "#e2412b", crisp: "#d98324", crispHi: "#f0a948", red: "#d7261e", yel: "#ffc93c" };
  let seed = 1;
  const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const shadow = (cx, cy, rx) => `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${rx * 0.11}" fill="#000" opacity=".14"/>`;

  /* ---------- burger: layers listed bottom to top ---------- */
  function burger(layers) {
    let y = 0, out = [];
    const L = 36, R = 164;
    const add = (h, fn) => { out.push(fn(y - h, y)); y -= h; };
    add(22, (t, b) => `<path d="M38 ${t}H162Q167 ${t} 163 ${t + 8}Q158 ${b} 144 ${b}H56Q42 ${b} 37 ${t + 8}Q33 ${t} 38 ${t}Z" fill="${C.bunLo}"/><path d="M40 ${t}H160" stroke="${C.bun}" stroke-width="4" stroke-linecap="round"/>`);
    for (const l of layers) {
      if (l === "patty" || l === "beef") add(17, (t) => `<rect x="${L}" y="${t}" width="128" height="17" rx="8.5" fill="${l === "beef" ? C.beef : C.patty}"/><path d="M48 ${t + 5}h10M74 ${t + 10}h12M104 ${t + 6}h9M130 ${t + 11}h12" stroke="#000" stroke-opacity=".25" stroke-width="2.5" stroke-linecap="round"/>`);
      if (l === "cheese") add(5, (t) => `<path d="M${L + 2} ${t}H${R - 2}L158 ${t + 9}L147 ${t + 4}L136 ${t + 15}L124 ${t + 4}L108 ${t + 11}L96 ${t + 4}L82 ${t + 14}L70 ${t + 4}L56 ${t + 10}L46 ${t + 4}Z" fill="${C.cheese}"/>`);
      if (l === "lettuce") add(7, (t) => `<path d="M${L - 3} ${t + 7}q5 -9 11 -2t11 -1t11 -2t11 1t11 -2t11 1t11 -2t11 1t11 -2t11 1t11 -2t13 2v4H${L - 3}z" fill="${C.lettuce}"/>`);
      if (l === "tomato") add(7, (t) => `<rect x="${L + 6}" y="${t}" width="54" height="8" rx="4" fill="${C.tomato}"/><rect x="${L + 64}" y="${t}" width="54" height="8" rx="4" fill="${C.tomato}"/>`);
      if (l === "crisp") add(20, (t) => `<path d="M${L - 4} ${t + 10}q4 -11 12 -8q6 -6 13 -1q8 -5 14 0q7 -5 14 0q7 -6 14 0q8 -5 14 0q7 -5 14 0q8 -4 13 2q9 -1 12 7q3 10 -6 12H${L + 2}q-9 -3 -6 -12z" fill="${C.crisp}"/><path d="M${L + 8} ${t + 7}q8 -3 16 0M${L + 44} ${t + 6}q8 -3 16 0M${L + 84} ${t + 7}q8 -3 16 0" stroke="${C.crispHi}" stroke-width="3" fill="none" stroke-linecap="round"/>`);
      if (l === "hash") add(12, (t) => `<rect x="${L + 6}" y="${t}" width="116" height="13" rx="5" fill="#e0a33a"/><path d="M${L + 14} ${t + 4}h18M${L + 50} ${t + 8}h22M${L + 90} ${t + 4}h20" stroke="#b9781c" stroke-width="2" stroke-linecap="round"/>`);
      if (l === "jalapeno") add(3, (t) => [52, 82, 112, 140].map(x => `<ellipse cx="${x}" cy="${t + 2}" rx="7" ry="3.4" fill="#3e9b35" stroke="#2c7426" stroke-width="1.5"/>`).join(""));
    }
    add(46, (t, b) => {
      const s = [[70, 18], [92, 12], [114, 16], [134, 22], [82, 28], [104, 26], [124, 32], [60, 30], [146, 34]];
      return `<path d="M${L} ${b - 5}C${L} ${t - 4} ${R} ${t - 4} ${R} ${b - 5}Q${R} ${b} 158 ${b}H42Q${L} ${b} ${L} ${b - 5}Z" fill="${C.bun}"/>
        <path d="M52 ${t + 22}C60 ${t + 8} 84 ${t + 3} 102 ${t + 4}" stroke="${C.bunHi}" stroke-width="7" fill="none" stroke-linecap="round"/>
        ${s.map(([x, dy]) => `<ellipse cx="${x}" cy="${t + dy}" rx="3.4" ry="1.8" fill="${C.seed}" transform="rotate(${(x % 3 - 1) * 25} ${x} ${t + dy})"/>`).join("")}`;
    });
    const h = -y, top = 8, bottom = 148, sc = Math.min(1, (bottom - top) / h);
    return shadow(100, 150, 72) + `<g transform="translate(${100 - 100 * sc} ${bottom}) scale(${sc})">${out.join("")}</g>`;
  }

  /* ---------- pizza (top view) ---------- */
  function pizza(kind) {
    seed = kind.length * 977 + 13;
    const cx = 100, cy = 78, r = 66;
    let top = "";
    const spots = (n, fn) => { let s = ""; for (let i = 0; i < n; i++) { const a = rnd() * 6.283, d = Math.sqrt(rnd()) * (r - 18); s += fn(cx + Math.cos(a) * d, cy + Math.sin(a) * d * 0.92, rnd()); } return s; };
    if (kind === "tikka") top = spots(13, (x, y, q) => `<rect x="${x - 6}" y="${y - 5}" width="12" height="10" rx="3.5" fill="#b4501f" transform="rotate(${q * 90} ${x} ${y})"/>`) + spots(7, (x, y) => `<circle cx="${x}" cy="${y}" r="5" fill="none" stroke="#f6d3e6" stroke-width="2"/>`) + spots(8, (x, y, q) => `<rect x="${x - 4}" y="${y - 1.5}" width="8" height="3" rx="1.5" fill="#2e8b2e" transform="rotate(${q * 180} ${x} ${y})"/>`);
    if (kind === "fajita") top = spots(10, (x, y, q) => `<rect x="${x - 9}" y="${y - 2.2}" width="18" height="4.4" rx="2.2" fill="${q > .5 ? "#3f9a3a" : "#e0392a"}" transform="rotate(${q * 180} ${x} ${y})"/>`) + spots(9, (x, y) => `<rect x="${x - 5}" y="${y - 4}" width="10" height="8" rx="3" fill="#c98a4a"/>`) + spots(7, (x, y) => `<circle cx="${x}" cy="${y}" r="3.5" fill="none" stroke="#222" stroke-width="2.2"/>`) + spots(10, (x, y) => `<circle cx="${x}" cy="${y}" r="2" fill="#ffe066"/>`);
    if (kind === "cheese") top = spots(22, (x, y, q) => `<circle cx="${x}" cy="${y}" r="${4 + q * 6}" fill="#fff2b8" opacity=".9"/>`) + spots(16, (x, y) => `<circle cx="${x}" cy="${y}" r="1.2" fill="#3c6b2a"/>`);
    const cuts = [0, 45, 90, 135].map(a => `<line x1="${cx - r + 6}" y1="${cy}" x2="${cx + r - 6}" y2="${cy}" stroke="#e8b45c" stroke-opacity=".55" stroke-width="2" transform="rotate(${a} ${cx} ${cy})"/>`).join("");
    return shadow(100, 150, 74) + `<ellipse cx="${cx}" cy="${cy + 6}" rx="${r + 6}" ry="${r * 0.92 + 6}" fill="#8a5a2b"/>
      <ellipse cx="${cx}" cy="${cy}" rx="${r}" ry="${r * 0.92}" fill="#e3a14a"/><ellipse cx="${cx}" cy="${cy}" rx="${r - 8}" ry="${(r - 8) * 0.92}" fill="#c9432a"/>
      <ellipse cx="${cx}" cy="${cy}" rx="${r - 11}" ry="${(r - 11) * 0.92}" fill="#ffd25a"/>${top}${cuts}`;
  }

  /* ---------- fries ---------- */
  function fries(kind) {
    let s = "";
    const xs = [62, 72, 82, 92, 100, 110, 120, 130, 140, 68, 88, 106, 126];
    xs.forEach((x, i) => { const h = 52 + (i * 37 % 22), rot = (i % 5 - 2) * 4; s += `<rect x="${x - 4.5}" y="${84 - h + 8}" width="9" height="${h}" rx="2" fill="${C.yel}" stroke="#e2a321" stroke-width="1.5" transform="rotate(${rot} ${x} 90)"/>`; });
    if (kind === "masala") for (let i = 0; i < 22; i++) s += `<circle cx="${60 + (i * 41 % 84)}" cy="${34 + (i * 17 % 46)}" r="1.6" fill="#c0301c"/>`;
    if (kind === "loaded") s += `<path d="M54 64Q66 50 80 60T106 58T132 60T148 66V80H54Z" fill="#ffb21f"/><path d="M60 64q6 14 4 22M92 60q4 12 2 26M128 62q4 12 0 20" stroke="#ffb21f" stroke-width="7" stroke-linecap="round"/>` + [70, 98, 124].map(x => `<circle cx="${x}" cy="58" r="5.5" fill="#3e9b35" stroke="#2c7426" stroke-width="2"/>`).join("") + `<path d="M62 52q12 -6 22 0t22 0t22 0" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round"/>`;
    return shadow(100, 150, 52) + s + `<path d="M48 78H152L141 148H59Z" fill="${C.red}"/><path d="M48 78Q100 100 152 78L150 92Q100 112 50 92Z" fill="#b51a14"/>
      <circle cx="100" cy="122" r="14" fill="${C.yel}"/><text x="100" y="128.5" text-anchor="middle" font-family="Baloo 2,sans-serif" font-weight="800" font-size="16" fill="${C.red}">FZ</text>`;
  }

  function nuggets() {
    const n = [[70, 92], [100, 86], [130, 92], [84, 108], [116, 108], [100, 100]];
    return shadow(100, 148, 70) + `<path d="M32 98H168L156 140H44Z" fill="#c62019"/><path d="M40 112h120M44 126h112" stroke="#fff" stroke-opacity=".5" stroke-width="5"/>` +
      n.map(([x, y], i) => `<path d="M${x - 17} ${y}q-2 -13 12 -15q10 -5 18 2q10 3 6 14q2 11 -12 12q-12 3 -19 -2q-7 -3 -5 -11z" fill="#d9902f"/><circle cx="${x - 6}" cy="${y - 5}" r="1.6" fill="#b06a1c"/><circle cx="${x + 5}" cy="${y + 2}" r="1.4" fill="#b06a1c"/><circle cx="${x - 1}" cy="${y + 4}" r="1.2" fill="#f2b85a"/>`).join("") +
      `<ellipse cx="150" cy="70" rx="20" ry="7" fill="#7a1a10"/><path d="M130 70v14q20 10 40 0V70" fill="#fff"/><ellipse cx="150" cy="70" rx="17" ry="5.5" fill="#d93a1f"/>`;
  }

  function wings() {
    const w = [[66, 98, -30], [100, 90, 0], [134, 98, 30], [82, 112, -15], [118, 112, 15]];
    return shadow(100, 148, 72) + `<ellipse cx="100" cy="116" rx="76" ry="26" fill="#3a2a22"/><ellipse cx="100" cy="112" rx="72" ry="22" fill="#5c4033"/>` +
      w.map(([x, y, r]) => `<g transform="rotate(${r} ${x} ${y})"><rect x="${x - 3}" y="${y - 36}" width="6" height="18" rx="3" fill="#f3e6d0"/><circle cx="${x - 4}" cy="${y - 37}" r="4" fill="#f3e6d0"/><circle cx="${x + 4}" cy="${y - 37}" r="4" fill="#f3e6d0"/>
        <path d="M${x - 14} ${y}q-2 -20 14 -22q16 2 14 22q0 12 -14 12q-14 0 -14 -12z" fill="#b3401c"/><path d="M${x - 7} ${y - 6}l3 -8" stroke="#e46a3a" stroke-width="3.5" stroke-linecap="round"/></g>`).join("") +
      [[56, 122], [146, 120], [100, 130], [74, 128], [128, 128]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="1.8" fill="#f3e6d0"/>`).join("");
  }

  function roll(kind) {
    const wrap = kind === "paratha" ? "#e0b066" : "#f0d290", fill = kind === "zinger" ? C.crisp : "#c98a4a";
    const spots = kind === "paratha" ? [[70, 70], [92, 86], [118, 66], [80, 104], [130, 92]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="6" ry="3.5" fill="#b07a2e" opacity=".7"/>`).join("") : "";
    return shadow(100, 148, 66) + `<g transform="rotate(-28 100 90)"><rect x="44" y="58" width="128" height="56" rx="28" fill="${wrap}"/>${spots}
      <ellipse cx="160" cy="86" rx="14" ry="28" fill="#f7e2b0"/><ellipse cx="161" cy="86" rx="10" ry="23" fill="#fff"/>
      <path d="M156 66q8 6 4 14q8 6 2 14q8 8 0 16" stroke="${C.lettuce}" stroke-width="6" fill="none" stroke-linecap="round"/><circle cx="163" cy="78" r="5" fill="${fill}"/><circle cx="160" cy="96" r="5.5" fill="${fill}"/><circle cx="165" cy="88" r="3" fill="${C.tomato}"/>
      <path d="M40 56H98V116H40Q28 86 40 56Z" fill="#fff"/><path d="M58 56V116M74 56V116M90 56V116" stroke="${C.red}" stroke-width="5"/></g>`;
  }

  function biryani(kind) {
    let g = "";
    seed = kind.length * 311 + 7;
    for (let i = 0; i < 70; i++) { const x = 46 + rnd() * 108, y = 64 + rnd() * 48 + Math.abs(x - 100) * 0.35; g += `<ellipse cx="${x}" cy="${y}" rx="3.4" ry="1.3" fill="${rnd() > .55 ? "#fff8e6" : "#f2a93b"}" transform="rotate(${rnd() * 180} ${x} ${y})"/>`; }
    const piece = kind === "aloo" ? [[82, 80], [112, 76], [100, 94]].map(([x, y]) => `<rect x="${x - 10}" y="${y - 9}" width="20" height="18" rx="7" fill="#e7b44a"/><path d="M${x - 5} ${y - 4}h8" stroke="#fff" stroke-opacity=".6" stroke-width="2.5" stroke-linecap="round"/>`).join("")
      : `<path d="M86 84q-4 -24 18 -26q22 2 18 24q-2 14 -18 14q-16 0 -18 -12z" fill="#9c3f16"/><path d="M118 70l18 -14" stroke="#f3e6d0" stroke-width="7" stroke-linecap="round"/><path d="M96 70q8 -6 16 0" stroke="#c86a2c" stroke-width="3" fill="none" stroke-linecap="round"/>`;
    return shadow(100, 150, 80) + `<ellipse cx="100" cy="122" rx="84" ry="24" fill="#f4f1ea"/><ellipse cx="100" cy="118" rx="72" ry="18" fill="#ddd6c6"/>
      <path d="M36 118Q46 60 100 52Q154 60 164 118Z" fill="#f2c36a"/>${g}${piece}
      <path d="M58 100q6 -8 12 -2M132 98q6 -8 12 -2" stroke="#3f9a3a" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M150 112a14 14 0 0 1 24 0z" fill="#ffe14d" stroke="#d8b21a" stroke-width="2"/>`;
  }

  function cup(color = C.red) {
    return shadow(100, 150, 40) + `<path d="M120 36L136 8" stroke="#fff" stroke-width="7" stroke-linecap="round"/><path d="M120 36L136 8" stroke="${C.red}" stroke-width="7" stroke-dasharray="5 6" stroke-linecap="round"/>
      <path d="M66 40H134L124 148H76Z" fill="${color}"/><path d="M70 82Q100 70 130 82L127 110Q100 98 73 110Z" fill="#fff"/><circle cx="100" cy="92" r="9" fill="${C.yel}"/>
      <rect x="60" y="30" width="80" height="12" rx="6" fill="#f1f1f1"/><rect x="60" y="30" width="80" height="5" rx="2.5" fill="#fff"/>`;
  }

  function mint() {
    return shadow(100, 150, 38) + `<path d="M112 40L130 6" stroke="#2c7426" stroke-width="6" stroke-linecap="round"/>
      <path d="M64 36H136L128 146H72Z" fill="#e9f7ef" opacity=".9"/><path d="M68 56H132L127 140H73Z" fill="#8fd14f"/>
      ${[[84, 80], [112, 96], [94, 118], [118, 70]].map(([x, y]) => `<rect x="${x - 7}" y="${y - 7}" width="14" height="14" rx="3" fill="#fff" opacity=".55" transform="rotate(20 ${x} ${y})"/>`).join("")}
      <path d="M80 46q-14 -18 6 -22q10 10 -6 22zM96 44q-4 -22 16 -18q2 14 -16 18z" fill="#2f9a3a"/><circle cx="136" cy="40" r="13" fill="#d9ef6a" stroke="#9cc22e" stroke-width="3"/><path d="M136 28v24M124 40h24" stroke="#9cc22e" stroke-width="1.5"/>`;
  }

  function shake() {
    return shadow(100, 150, 38) + `<path d="M108 30L124 0" stroke="#fff" stroke-width="7" stroke-linecap="round"/><path d="M108 30L124 0" stroke="#e2412b" stroke-width="7" stroke-dasharray="5 6"/>
      <path d="M66 50H134L124 148H76Z" fill="#7a3e1d"/><path d="M68 66H132" stroke="#fff" stroke-opacity=".35" stroke-width="4"/><path d="M80 60V140" stroke="#fff" stroke-opacity=".25" stroke-width="5" stroke-linecap="round"/>
      <path d="M62 52q-6 -14 12 -16q2 -16 22 -12q14 -12 28 2q18 -2 16 14q10 8 -4 12H66q-10 0 -4 0z" fill="#fff6ec"/><circle cx="104" cy="22" r="8" fill="#d7261e"/><path d="M104 14q4 -10 12 -12" stroke="#2c7426" stroke-width="2.5" fill="none"/>`;
  }

  const g = (svg, x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})">${svg}</g>`;
  const draw = {
    "burger": () => burger(["crisp", "lettuce"]),
    "burger-chicken": () => burger(["patty", "tomato", "lettuce"]),
    "burger-beef": () => burger(["beef", "cheese", "lettuce"]),
    "burger2": () => burger(["beef", "cheese", "beef", "cheese", "lettuce"]),
    "burger3": () => burger(["crisp", "cheese", "hash", "jalapeno", "lettuce", "tomato"]),
    "pizza-tikka": () => pizza("tikka"), "pizza-fajita": () => pizza("fajita"), "pizza-cheese": () => pizza("cheese"),
    "fries": () => fries(""), "fries-masala": () => fries("masala"), "fries-loaded": () => fries("loaded"),
    "nuggets": nuggets, "wings": wings,
    "roll": () => roll(""), "roll-zinger": () => roll("zinger"), "roll-paratha": () => roll("paratha"),
    "biryani": () => biryani("chicken"), "biryani-aloo": () => biryani("aloo"),
    "drink": () => cup(), "mint": mint, "shake": shake,
    "deal-solo": () => g(fries(""), 58, 6, .62) + g(cup(), -4, 14, .6) + g(burger(["crisp", "lettuce"]), 30, 46, .72),
    "deal-roll": () => g(cup(), 88, 4, .52) + g(cup("#1f6b2a"), 112, 18, .52) + g(fries("masala"), -6, 30, .6) + g(roll(""), 40, 40, .72),
    "deal-pizza": () => g(cup(), 120, 10, .56) + g(wings(), -10, 60, .56) + g(pizza("tikka"), 28, 30, .76),
    "deal-family": () => g(cup(), 132, 0, .5) + g(fries(""), -10, 8, .5) + g(nuggets(), 118, 78, .44) + g(burger(["crisp", "lettuce"]), 8, 66, .5) + g(burger(["crisp", "lettuce"]), 56, 50, .62),
    "deal-mega": () => g(pizza("fajita"), 74, 0, .62) + g(pizza("tikka"), -8, 4, .58) + g(cup(), 150, 30, .42) + g(fries("loaded"), -6, 74, .48) + g(burger(["crisp", "lettuce"]), 44, 66, .58) + g(burger(["crisp", "lettuce"]), 100, 72, .52)
  };
  const cache = {};
  function get(key) { if (!draw[key]) key = "burger"; return cache[key] ||= `<svg viewBox="0 0 200 160" aria-hidden="true">${draw[key]()}</svg>`; }

  function hero() {
    const rays = Array.from({ length: 16 }, (_, i) => `<path d="M280 250L${280 + 520 * Math.cos(i * 0.3927)} ${250 + 520 * Math.sin(i * 0.3927)}L${280 + 520 * Math.cos(i * 0.3927 + 0.2)} ${250 + 520 * Math.sin(i * 0.3927 + 0.2)}Z" fill="#fff" opacity=".07"/>`).join("");
    const steam = [240, 280, 320].map((x, i) => `<path class="steam" style="animation-delay:${i * 0.7}s" d="M${x} 120q-14 -20 0 -40t0 -40" stroke="#fff" stroke-width="8" fill="none" stroke-linecap="round" opacity=".55"/>`).join("");
    const chili = (x, y, r) => `<g transform="translate(${x} ${y}) rotate(${r})"><path d="M0 0q30 -6 44 18q-26 -2 -44 -18z" fill="#e0261c"/><path d="M0 0q-6 -6 -4 -12" stroke="#2c7426" stroke-width="4" stroke-linecap="round" fill="none"/></g>`;
    const leaf = (x, y, r) => `<path transform="translate(${x} ${y}) rotate(${r})" d="M0 0q16 -22 36 0q-18 18 -36 0z" fill="#3f9a3a"/>`;
    return `<svg viewBox="0 0 560 470" role="img" aria-label="Zinger burger with fries and a cold drink">
      <defs><radialGradient id="rg"><stop offset=".45" stop-color="#fff"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient><mask id="rm"><rect width="560" height="470" fill="url(#rg)"/></mask></defs>
      <g mask="url(#rm)">${rays}</g><circle cx="280" cy="270" r="178" fill="#ffc93c"/><circle cx="280" cy="270" r="178" fill="none" stroke="#fff" stroke-width="3" stroke-dasharray="2 12" opacity=".7"/>
      ${steam}${g(fries("masala"), 70, 116, 1.45)}${g(cup(), 330, 108, 1.45)}${g(burger(["crisp", "cheese", "lettuce", "tomato"]), 96, 196, 1.85)}
      ${chili(50, 400, -20)}${chili(470, 92, 40)}${leaf(470, 400, -30)}${leaf(60, 92, 20)}
    </svg>`;
  }
  return { get, hero };
})();
