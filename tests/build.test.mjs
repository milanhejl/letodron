import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import sharp from 'sharp';

const read = file => readFileSync(join('dist', file), 'utf8');
const files = readdirSync('dist/_astro');
const origin = 'https://letodron.cz';
const details = ['/sluzby/letecke-foto-video/', '/sluzby/inspekcni-lety/', '/sluzby/mapovani-3d-modely/'];
const routes = ['/', '/sluzby/', ...details, '/ukazky/', '/o-mne/', '/kontakt/'];
const pages = new Map(routes.map(path => [path, read(path + 'index.html')]));

test('Mapa webu obsahuje přesně osm veřejných adres', () => {
  const urls = Array.from(read('sitemap.xml').matchAll(/<loc>(.*?)<\/loc>/g), m => m[1]);
  assert.deepEqual(urls.sort(), routes.map(path => origin + path).sort());
  assert.ok(read('robots.txt').includes('Sitemap: ' + origin + '/sitemap.xml'));
  assert.ok(read('404.html').includes('noindex'));
  assert.ok(!existsSync('dist/materials'));
  assert.match(read('_headers'), /immutable/);
});

test('Jedinečné titulky, nadpisy a popisy', () => {
  for (const pattern of [/<title>(.+?)<\/title>/, /<h1\b[^>]*>(.+?)<\/h1>/, /<meta name="description" content="(.+?)"/]) {
    const values = Array.from(pages.values(), html => html.match(pattern)[1]);
    assert.equal(new Set(values).size, routes.length);
  }
});

for (const [path, html] of pages) {
  test(path + ' – metadata, kontakty a strukturovaná data', () => {
    assert.match(html, /<html lang="cs">/);
    assert.equal(html.match(/<h1\b/g)?.length, 1);
    assert.ok(!html.includes('noindex'));
    assert.ok(html.includes('rel="canonical" href="' + origin + path + '"'));
    assert.ok(html.includes('property="og:url" content="' + origin + path + '"'));
    const snippet = html.match(/<script type="application\/ld\+json">(.+?)<\/script>/s);
    const items = JSON.parse(snippet[1])['@graph'];
    const provider = items.find(x => x['@type'] === 'LocalBusiness');
    assert.equal(provider.email, 'milan@letodron.cz');
    assert.equal(provider.telephone, '+420724093456');
    assert.ok(html.includes('mailto:' + provider.email + '"'));
    assert.ok(html.includes('tel:' + provider.telephone + '"'));
    assert.ok(existsSync(join('dist', new URL(provider.image).pathname)));
    const offers = items.filter(x => x['@type'] === 'Service');
    if (path === '/' || path === '/sluzby/') assert.equal(offers.length, 3);
    if (details.includes(path)) {
      assert.equal(offers.length, 1);
      assert.equal(offers[0].url, origin + path);
      assert.match(html, /mailto:milan@letodron.cz\?subject=/);
    }
    if (path !== '/') {
      const crumbs = items.find(x => x['@type'] === 'BreadcrumbList').itemListElement;
      assert.equal(crumbs.at(-1).item, origin + path);
    }
  });

  test(path + ' – odkazy, obrázky a minifikace', () => {
    for (const [, href] of html.matchAll(/href="([/#][^"]*)"/g)) {
      const target = new URL(href, origin + path);
      if (!target.pathname.endsWith('/')) {
        assert.ok(existsSync(join('dist', target.pathname)), href);
        continue;
      }
      assert.ok(pages.has(target.pathname), href);
      if (target.hash) assert.ok(pages.get(target.pathname).includes('id="' + target.hash.slice(1) + '"'), href);
    }
    for (const file of html.match(/\/_astro\/[\w.-]+/g)) {
      assert.ok(existsSync(join('dist', file)), file);
    }
    assert.doesNotMatch(html, /(?:src|srcset)="https?:/);
    assert.ok(html.split('\n').length < 20);
    const gallery = html.includes('data-caption=');
    assert.equal(html.includes('Lightbox.astro_'), gallery);
    assert.equal(html.includes('Hero.astro_'), path === '/');
    if (path !== '/kontakt/') assert.ok(html.includes('fetchpriority="high"'));
    for (const [picture] of html.matchAll(/<picture>.*?<\/picture>/gs)) {
      assert.match(picture, /<source type="image\/avif" srcset="[^"]+\.avif \d+w, /);
      assert.match(picture, /\.webp \d+w/);
      assert.ok(picture.indexOf('image/avif') < picture.indexOf('.webp'));
      assert.match(picture, /<img\b[^>]*\salt(?:="|\s|>)/);
    }
  });
}

test('Původní záložky, čtrnáct různých ukázek a obě videa', () => {
  for (const id of ['uvod', 'sluzby', 'ukazky', 'o-mne', 'postup', 'kontakt']) {
    assert.ok(pages.get('/').includes('id="' + id + '"'));
  }
  const portfolio = pages.get('/ukazky/');
  const images = [...portfolio.matchAll(/<a href="\/_astro\/([^.]+)\.[^"]+\.webp" data-caption=/g)];
  const names = readdirSync('src/assets').filter(n => n.endsWith('.webp')).map(n => n.slice(0,-5));
  assert.equal(names.length, 14);
  assert.deepEqual(images.map(m => m[1]).sort(), names.sort());
  for (const name of ['model-pole', 'letecka-mapa', 'kontrola-vymery', 'mereni-webodm']) {
    for (const path of ['/ukazky/', '/sluzby/mapovani-3d-modely/']) {
      assert.ok(pages.get(path).includes('/_astro/' + name + '.'));
    }
  }
  for (const id of ['dQMgEXfAmt0', 'OHsLodVpIvA']) {
    assert.ok(portfolio.includes('https://www.youtube.com/watch?v=' + id));
  }
  assert.match(portfolio, /loading="lazy"/);
});

test('Minifikovaný výstup a obsahové hashe', () => {
  for (const extension of ['css', 'js']) {
    const matches = files.filter(f => f.endsWith('.' + extension));
    assert.ok(matches.length);
    for (const f of matches) {
      assert.match(f, /\.[\w-]{6,}\.(css|js)$/);
      assert.ok(read('_astro/' + f).split('\n').length < 10, f);
    }
  }
});

test('Fotografie bez EXIF, IPTC a XMP', async () => {
  for (const format of ['avif', 'webp', 'jpeg']) {
    const photos = files.filter(f => f.endsWith('.' + format));
    assert.ok(photos.length >= 3);
    for (const file of photos) {
      const metadata = await sharp(join('dist/_astro', file)).metadata();
      assert.ok(!metadata.exif && !metadata.iptc && !metadata.xmp, file);
    }
  }
});

test('Přednačítání používá místní skript a krátkou cache HTML', () => {
  const bundle = files.find(file => /^preload\.[\w-]+\.js$/.test(file));
  assert.ok(bundle);
  assert.match(read('_astro/' + bundle), /HX-Preloaded/);
  for (const html of pages.values()) {
    assert.match(html, /<body [^>]*hx-ext="preload"/);
    assert.ok(!html.includes(bundle), 'HTMX se má načíst až podle možností zařízení');
    assert.doesNotMatch(html, /hx-boost=/);
  }
  const headers = read('_headers');
  for (const route of ['/', '/*/']) {
    assert.ok(headers.includes('\n' + route + '\n  Cache-Control: public, max-age=60\n'));
  }
});

test('Náhled každého videa odpovídá jeho ID na YouTube', () => {
  assert.ok(pages.get('/ukazky/').includes('Kostel ve Vítochově'));
  for (const path of ['/ukazky/', '/sluzby/letecke-foto-video/']) {
    const cards = [...pages.get(path).matchAll(/<a href="https:\/\/www.youtube.com\/watch\?v=([\w-]+)"[^>]*>(.*?)<\/a>/gs)];
    assert.equal(cards.length, 2);
    for (const [, id, card] of cards) assert.ok(card.includes('/_astro/' + id + '.'), id);
  }
});
