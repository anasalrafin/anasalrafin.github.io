// One-off generator for cad-simulation.html (after this, just edit the HTML directly).
import { writeFileSync } from 'node:fs';
const P = [
  ['almirah', 'Almirah Sheet Metal Design', 1, 6, 'Design'],
  ['switch-box', 'Switch Box Sheet Metal Design', 7, 12, 'Design'],
  ['dehumidifier', 'Practical Dehumidifier Design & Simulation', 13, 21, 'Design + Simulation'],
  ['roll-cage', 'Roll Cage Design & Simulation', 22, 27, 'Design + Simulation'],
  ['weed-puller', 'Ergonomic Weed Puller Design', 28, 34, 'Design'],
  ['wind-generator', 'Vertical Wind Generator Design & Rendering', 35, 38, 'Design + Rendering'],
  ['eye-lamp', 'Multi-Legged Eye Lamp Design & Rendering', 39, 40, 'Design + Rendering'],
  ['scotch-yoke', 'Scotch Yoke Mechanism', 41, 46, 'Mechanism'],
  ['disk-brake', 'Disk Brake Simulation – Heat & Stress Distribution Study', 47, 50, 'Simulation'],
  ['bullet', 'Bullet Penetration Simulation in ANSYS Explicit Dynamics', 51, 52, 'Simulation'],
  ['naca-wing', 'Modal Analysis of NACA 0012 Wing', 53, 54, 'Simulation'],
  ['bifurcating-artery', 'Blood Flow Simulation in Bifurcating Artery', 55, 57, 'CFD'],
  ['blade-drag', 'CFD Simulation of Drag on Blade Surface', 58, 60, 'CFD'],
  ['missile', 'Supersonic Flow Over Tandem Canard Missile', 61, 63, 'CFD'],
  ['solar-car', 'Aerodynamic Analysis of a Solar Car in Virtual Wind Tunnel', 64, 66, 'CFD'],
];
const esc = s => s.replace(/&/g, '&amp;');
const nav = P.map(([id, t]) => `<a href="#${id}">${esc(t.split(' – ')[0].replace(/ Design.*| Simulation in.*/, ''))}</a>`).join('');
const blocks = P.map(([id, t, a, b, kind], i) => {
  const imgs = [];
  for (let n = a; n <= b; n++) {
    const f = `assets/img/cad-simulation/${String(n).padStart(2, '0')}.webp`;
    imgs.push(`          <a href="${f}" data-lb><img src="${f}" alt="${esc(t)} — image ${n - a + 1}" loading="lazy"></a>`);
  }
  return `      <div class="cad-block reveal" id="${id}">
        <header><h3>${esc(t)}</h3><span class="n">${String(i + 1).padStart(2, '0')} · ${esc(kind)}</span></header>
        <div class="gallery sm contain" data-lb-group>
${imgs.join('\n')}
        </div>
      </div>`;
}).join('\n');
writeFileSync('cad-simulation.html', `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>CAD &amp; Simulation — Anas Al Rafin</title>
<meta name="description" content="CAD design, rendering, FEA and CFD portfolio by Anas Al Rafin.">
<link rel="icon" href="assets/favicon.svg" type="image/svg+xml">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Inter+Tight:wght@400;500;600&family=Instrument+Serif:ital@0;1&family=JetBrains+Mono:wght@500&display=swap" rel="stylesheet">
<link rel="stylesheet" href="assets/css/style.css">
</head>
<body>
<main id="main">

  <section class="page-hero dark grid-bg">
    <div class="wrap reveal">
      <span class="eyebrow">Portfolio · ${P.length} projects</span>
      <h1>CAD <span class="serif">&amp; simulation.</span></h1>
      <p class="lead">Sheet metal, mechanisms, product design, FEA and CFD. Tap any image to view it large.</p>
      <div class="cad-nav">${nav}</div>
    </div>
  </section>

  <section>
    <div class="wrap">
${blocks}
    </div>
  </section>

</main>
<script src="assets/js/main.js"></script>
</body>
</html>
`);
