# Letodron.cz

Český jednostránkový web Milana Hejla. Astro vytváří čistě statické HTML, CSS, JavaScript a obrázky. Web nepotřebuje serverové funkce, API, databázi ani tajné klíče.

## Lokální spuštění

Použijte Node.js 24.24.0 a pnpm 11.25.0. Verze jsou zaznamenané v `.node-version` a `package.json`. Pokud pnpm chybí, můžete ho nainstalovat příkazem `npm install --global pnpm@11.25.0`.

```sh
pnpm install --frozen-lockfile
pnpm run dev
```

Otevřete adresu vypsanou v terminálu. Produkční sestavení, test a náhled spustíte takto.

```sh
pnpm run build
pnpm test
pnpm run preview
```

První build může trvat déle kvůli převodu fotografií. Další sestavení využijí lokální mezipaměť. Obsah složky `dist` při každém buildu vznikne znovu. Prohlížení přes lokální HTTP server zajistí správné načtení cest od kořene webu. Náhled Astro neaplikuje pravidla Cloudflare ze souboru `_headers`.

## Úpravy obsahu

- V `src/content.ts` jsou kontakty, služby, kroky spolupráce, navigace a výběr fotografií. Z kontaktních údajů a služeb se sestavují také strukturovaná data.
- V `src/pages/index.astro` upravíte nadpis, úvod, osobní představení a SEO texty. Změnu jména nebo působiště promítněte i do ručně psaných textů. Zkontrolujte také chybovou stránku v `src/pages/404.astro`.
- Pro úpravu barev a rozložení slouží `src/styles/site.css`. Interakce obstarává `src/site.ts`. Písmo Manrope se načítá z vlastní domény, licenci obsahuje `public/manrope-license.txt`.
- Náhradní fotografie uložte do `src/assets` jako WebP bez soukromých metadat, nejlépe v poměru 4:3. Pro úvod použijte šířku 2560 px, pro galerii alespoň 1680 px a pro sekci O mně 1280 px. Upravte i titulky a alternativní popisy v `src/content.ts`. Fotka v oddílu O mně je načtená přímo v šabloně. Úvodní přepínač má tři pozice. První snímek slouží i pro náhled odkazu.
- Komponenta `src/components/Photo.astro` nabízí podle velikosti obrazovky různé šířky AVIF a WebP. JPEG slouží jako záloha a jako náhled při sdílení. Zvětšená galerie načítá WebP až po otevření snímku. Soukromé originály v `materials` nejsou součástí webu a pro build nejsou potřeba.
- Kontaktní odkazy používají `tel:` a `mailto:`. Tlačítka u služeb předvyplní předmět e-mailu. YouTube se otevírá až po kliknutí na odkaz.

## Cloudflare Pages

Do Git repozitáře vložte zdrojový projekt včetně souborů začínajících tečkou, pnpm lockfile a pracovních obrázků v `src/assets`. Složky `materials`, `node_modules`, `.astro` a `dist` jsou vyloučené souborem `.gitignore`. V Pages propojte repozitář a nastavte pro produkci i náhledy následující hodnoty.

| Volba | Hodnota |
| --- | --- |
| Root directory | Kořen repozitáře s package.json |
| Build system | v3 |
| Build command | `pnpm run build` |
| Build output directory | `dist` |
| NODE_VERSION | `24.24.0` |
| PNPM_VERSION | `11.25.0` |

Použijte automatickou instalaci závislostí Pages. Minifikaci HTML provádí Astro, minifikaci stylů a skriptů Vite. Pro spuštění kontrol přímo v Pages lze jako příkaz nastavit `pnpm run build && pnpm test`. Nasazujte jen obsah `dist`. Pro ruční Direct Upload je určen archiv `letodron-dist.zip`, který již obsahuje sestavené soubory v kořeni. Pro další automatické buildy použijte zdrojový projekt.

Před přepnutím domény ověřte náhled na pages.dev. Pokud pro letodron.cz běží jiný projekt, nejprve zkontrolujte, kam je doména přiřazena. Produkční adresa pro kanonické odkazy, Open Graph, robots.txt a sitemap.xml je https://letodron.cz/. Při změně domény upravte také `astro.config.mjs`, `public/robots.txt`, `public/sitemap.xml` a testy.

Pravidla v `public/_headers` nastavují bezpečnostní hlavičky, noindex pro doménu projektu pages.dev a roční cache pro soubory s obsahovým hashem. Po nasazení zkontrolujte adresu /, /robots.txt, /sitemap.xml a neexistující cestu s HTTP 404. Na vlastní doméně ověřte, že odpověď nemá noindex. Zkontrolujte také přímý odkaz na e-mail, zvlášť pokud je v Cloudflare zapnuté maskování e-mailových adres.

Dokumentace Cloudflare Pages k [nastavení buildu](https://developers.cloudflare.com/pages/configuration/build-configuration/), [verzím nástrojů](https://developers.cloudflare.com/pages/configuration/build-image/) a [hlavičkám odpovědí](https://developers.cloudflare.com/pages/configuration/headers/).
