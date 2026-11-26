// Converts tools/raw/<page>/* into compressed WebP in assets/img/<page>/ and writes tools/manifest.json
import sharp from 'sharp';
import { readdir, mkdir, writeFile } from 'node:fs/promises';
import { join, dirname, parse } from 'node:path';
import { fileURLToPath } from 'node:url';
const here = dirname(fileURLToPath(import.meta.url));
const raw = join(here, 'raw'), out = join(here, '..', 'assets', 'img');
const sheetDir = process.argv[2];
const manifest = {};
for (const page of await readdir(raw)) {
  await mkdir(join(out, page), { recursive: true });
  manifest[page] = [];
  const thumbs = [];
  for (const f of (await readdir(join(raw, page))).sort()) {
    const src = join(raw, page, f), name = parse(f).name;
    const animated = f.endsWith('.gif');
    const img = sharp(src, { animated }).resize({ width: animated ? 640 : 1400, withoutEnlargement: true });
    const info = await img.webp({ quality: animated ? 45 : 78, effort: 5 }).toFile(join(out, page, name + '.webp'));
    manifest[page].push({ file: `${page}/${name}.webp`, w: info.width, h: animated ? info.pageHeight ?? info.height : info.height, kb: Math.round(info.size / 1024) });
    if (sheetDir) thumbs.push(await sharp(src, { pages: 1 }).resize(260, 180, { fit: 'contain', background: '#fff' }).extend({ top: 22, background: '#fff' })
      .composite([{ input: Buffer.from(`<svg width="260" height="22"><text x="4" y="17" font-size="16" font-family="Arial" fill="red">${name}</text></svg>`), top: 0, left: 0 }]).png().toBuffer());
  }
  if (sheetDir) {
    const cols = 6, rows = Math.ceil(thumbs.length / cols);
    await sharp({ create: { width: cols * 264, height: rows * 206, channels: 3, background: '#ddd' } })
      .composite(thumbs.map((t, i) => ({ input: t, left: (i % cols) * 264, top: Math.floor(i / cols) * 206 }))).png().toFile(join(sheetDir, page + '.png'));
  }
}
await writeFile(join(here, 'manifest.json'), JSON.stringify(manifest, null, 1));
