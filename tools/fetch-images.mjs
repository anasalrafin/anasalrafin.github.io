// One-off helper: downloads the images from the old Google Site into assets/img/<page>/NN.<ext>
import { mkdir, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
const root = join(dirname(fileURLToPath(import.meta.url)), '..', 'assets', 'img');
const base = 'https://sites.google.com/view/anas-al-rafin/';
const pages = ['home','academics','research','publications','experience','projects/flood-relief-and-rescue-bot','projects/electrical-vehicle','projects/mars-rover','projects/sounding-rocket','co-curricular-activities/aiaa-aust-student-branch','co-curricular-activities/aust-robotics-club','cad-simulation','trainings-industrial-exposure','awards-and-achievements'];
const skip = new Set();
// footer icons appear on every page; collect them from home to skip
for (const p of pages) {
  const html = await (await fetch(base + p)).text();
  const urls = [...html.matchAll(/<img[^>]+src="(https:\/\/sites\.google\.com\/sitesv-images-rt\/[^"]+)"[^>]*>/g)].map(m => [m[1].replace(/&amp;/g, '&'), m[0]]);
  const list = urls.filter(([u, tag]) => !/alt="(LinkedIn|Link|Email)"/.test(tag)).map(([u]) => u);
  const uniq = [...new Set(list)];
  const slug = p.split('/').pop();
  await mkdir(join(root, slug), { recursive: true });
  let i = 0;
  for (const u of uniq) {
    i++;
    const r = await fetch(u.replace(/=w\d+$/, '') + '=w1400');
    const ct = r.headers.get('content-type') || '';
    const ext = ct.includes('png') ? 'png' : ct.includes('gif') ? 'gif' : ct.includes('webp') ? 'webp' : 'jpg';
    const buf = Buffer.from(await r.arrayBuffer());
    await writeFile(join(root, slug, String(i).padStart(2, '0') + '.' + ext), buf);
  }
  console.log(slug, uniq.length);
}
