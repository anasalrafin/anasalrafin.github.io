import { readFile, writeFile, rm } from 'node:fs/promises';
const html = await (await fetch('https://sites.google.com/view/anas-al-rafin/cad-simulation')).text();
const uniq = [...new Set([...html.matchAll(/<img[^>]+src="(https:\/\/sites\.google\.com\/sitesv-images-rt\/[^"]+)"[^>]*>/g)].filter(m => !/alt="(LinkedIn|Link|Email)"/.test(m[0])).map(m => m[1].replace(/&amp;/g, '&')))];
for (let i = 1; i <= uniq.length; i++) {
  const f = `raw/cad-simulation/${String(i).padStart(2, '0')}.jpg`;
  let b; try { b = await readFile(f); } catch { continue; }
  if (b[0] !== 0x3c) continue;
  for (let a = 0; a < 6; a++) {
    await new Promise(r => setTimeout(r, 300));
    const r = await fetch(uniq[i - 1]);
    const ct = r.headers.get('content-type') || '';
    if (!ct.startsWith('image')) { console.log(i, 'retry', r.status, ct); continue; }
    const ext = ct.includes('png') ? 'png' : ct.includes('gif') ? 'gif' : 'jpg';
    await rm(f); await writeFile(f.replace(/jpg$/, ext), Buffer.from(await r.arrayBuffer())); console.log(i, 'ok', ext); break;
  }
}
