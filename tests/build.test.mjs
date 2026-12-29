import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import sharp from 'sharp';

const read = file => readFileSync(join('dist', file), 'utf8');
const html = read('index.html');
const files = readdirSync('dist/_astro');

test('Česká stránka, vyhledávače a strukturovaná data', () => {
  assert.match(html, /<html lang="cs">/);
  assert.equal(html.match(/<h1\b/g)?.length, 1);
  assert.ok(html.includes('<link rel="canonical" href="https://letodron.cz/">'));
  assert.ok(!html.includes('noindex'));
  const snippet = html.match(/<script type="application\/ld\+json">(.+?)<\/script>/s);
  const items = JSON.parse(snippet[1])['@graph'];
  assert.equal(items.filter(x => x['@type'] === 'Service').length, 3);
  const provider = items.find(x => x['@type'] === 'LocalBusiness');
  assert.ok(html.includes('mailto:' + provider.email + '"'));
  assert.ok(html.includes('tel:' + provider.telephone + '"'));
  assert.ok(existsSync(join('dist', new URL(provider.image).pathname)));
  assert.match(read('robots.txt'), /Sitemap: https:\/\/letodron.cz\/sitemap.xml/);
  assert.ok(read('sitemap.xml').includes('<loc>https://letodron.cz/</loc>'));
  assert.ok(read('404.html').includes('noindex'));
});

test('Vnitřní odkazy a lokální soubory', () => {
  for (const [, target] of html.matchAll(/href="\/?#([^"]+)"/g)) {
    assert.ok(html.includes('id="' + target + '"'), target);
  }
  for (const path of html.match(/\/_astro\/[\w.-]+/g)) {
    assert.ok(existsSync(join('dist', path)), path);
  }
  assert.doesNotMatch(html, /(?:src|srcset)="https?:/);
  assert.ok(!existsSync('dist/materials'));
  assert.match(read('_headers'), /immutable/);
});

test('Minifikovaný výstup a obsahové hashe', () => {
  assert.ok(html.split('\n').length < 20);
  for (const extension of ['css', 'js']) {
    const matches = files.filter(f => f.endsWith('.' + extension));
    assert.ok(matches.length);
    for (const f of matches) {
      assert.match(f, /\.[\w-]{6,}\.(css|js)$/);
      assert.ok(read('_astro/' + f).split('\n').length < 10, f);
    }
  }
});

test('Responzivní snímky bez EXIF, IPTC a XMP', async () => {
  for (const format of ['avif', 'webp', 'jpeg']) {
    const photos = files.filter(f => f.endsWith('.' + format));
    assert.ok(photos.length >= 3);
    for (const file of photos) {
      const metadata = await sharp(join('dist/_astro', file)).metadata();
      assert.ok(!metadata.exif && !metadata.iptc && !metadata.xmp, file);
    }
  }
  assert.match(html, /fetchpriority="high"/);
  assert.match(html, /loading="lazy"/);
});

test('Fotografie nabízejí AVIF, WebP a záložní JPEG, galerie používá více velikostí', () => {
  const pictures = html.match(/<picture>.*?<\/picture>/gs) ?? [];
  assert.ok(pictures.length > 0);
  for (const picture of pictures) {
    assert.match(picture, /<source type="image\/avif" srcset="[^"]+\.avif \d+w, /);
    assert.match(picture, /<source type="image\/webp" srcset="[^"]+\.webp \d+w, /);
    assert.match(picture, /<img src="[^"]+\.jpeg"/);
    assert.ok(picture.indexOf('image/avif') < picture.indexOf('image/webp'));
  }
  const gallery = [...html.matchAll(/<a href="([^"]+\.webp)" data-srcset="([^"]+)"/g)];
  assert.ok(gallery.length > 0);
  for (const [, href, srcset] of gallery) {
    assert.match(srcset, /\.webp 800w, .*\.webp 1280w, /);
    assert.ok(srcset.endsWith(href + ' 1680w'));
  }
});
