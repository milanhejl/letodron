# Letodron.cz

Český web Milana Hejla má osm samostatných stránek a vlastní chybovou stránku 404. Astro vytváří čistě statické HTML, CSS, JavaScript a obrázky. Web nepotřebuje serverové funkce, API, databázi ani tajné klíče.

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

## Stránky a úpravy obsahu

| Adresa | Obsah |
| --- | --- |
| `/` | Úvod, výběr fotografií a postup spolupráce |
| `/sluzby/` | Porovnání služeb, postup a tvorba ceny |
| `/sluzby/letecke-foto-video/` | Fotografie, natáčení a ukázky videí |
| `/sluzby/inspekcni-lety/` | Vizuální dokumentace od celku k detailu |
| `/sluzby/mapovani-3d-modely/` | Ortofotomapa, fotogrammetrie a ilustrační schéma |
| `/ukazky/` | Deset fotografií, čtyři ukázky fotogrammetrie a dvě videa |
| `/o-mne/` | Milan Hejl, oprávnění, technika a působiště |
| `/kontakt/` | Telefon, e-mail, IČO, poptávky a časté otázky |

- V `src/content.ts` jsou kontakty, služby, příklady využití, časté otázky ke službám, popisy fotografií, odkazy na videa a adresy stránek. Při změně kontaktů zkontrolujte také texty na stránce Kontakt a testy.
- Samostatné stránky najdete v `src/pages`. Šablona `sluzby/[slug].astro` generuje z dat všechny tři detaily služeb. Vlastní ilustrace mapování je v `src/components/MapDiagram.astro`.
- Sdílenou hlavičku, navigaci, patičku a metadata spravuje `src/components/Layout.astro`. Mapa webu se generuje v `src/pages/sitemap.xml.ts`. Po přidání stránky aktualizujte seznam adres a testy. Zachovejte původní kotvy na úvodu, aby fungovaly starší odkazy.
- Pro úpravu vzhledu slouží `src/styles/site.css`. Soubor `src/site.ts` obsluhuje navigaci. Skripty galerie a úvodních snímků se načítají jen tam, kde se používají. Písmo Manrope se načítá z vlastní domény, licenci obsahuje `public/manrope-license.txt`.
- Kontaktní odkazy používají `tel:` a `mailto:`. Tlačítka u služeb předvyplní předmět e-mailu. U videí změňte ID z YouTube, název, datum a délku. Náhled videa uložte do `src/assets/videos/` pod názvem `ID_VIDEA.jpg`. Podle stejného ID se sestaví odkaz na YouTube i cesta k náhledu.

## Přednačítání stránek

Lokálně zabalené rozšíření HTMX preload načte HTML jiné stránky webu po 100 ms nad odkazem. Platí pro zařízení podporující najetí ukazatelem, pokud prohlížeč nehlásí úsporu dat. Odkazy v rámci stránky, samotné fotografie, YouTube, telefon a e-mail se nepřednačítají. Prohlížeč dál otevírá stránky běžným způsobem i bez JavaScriptu.

Cloudflare Pages nastaví pro úvod a adresy končící lomítkem platnost HTML na 60 sekund. Prohlížeč tak může při kliknutí použít přednačtený obsah. Po nasazení může návštěvník po tuto dobu vidět předchozí verzi stránky.

## Fotografie a soukromí

V `src/assets` jsou pouze pracovní kopie WebP bez soukromých metadat, nejlépe v poměru 4:3. Pro úvodní snímky použijte šířku 2560 px, pro ostatní fotografie v galerii alespoň 1680 px. V souboru `src/content.ts` zkontrolujte popisky, alternativní text a zařazení do skupin. Po změně počtu fotografií upravte také kontrolu v testech.

| Zdroj v materials | Pracovní kopie |
| --- | --- |
| DJI_0160.JPG | ranni-mlha.webp |
| DJI_0570.png | zimni-setkani.webp |
| DJI_0825.JPG | kostel.webp |
| DJI_0599.JPG a DJI_0596.JPG | opevneni.webp a strilna.webp |
| DJI_0892.JPG a DJI_0893.JPG | konstrukce.webp a mechanismus.webp |
| DJI_0911.JPG, DJI_0910.JPG a DJI_0913.JPG | inspekce.webp, lavka.webp a detail.webp |
| Vložení do letecké mapy.png | letecka-mapa.webp |
| Kontrola výměry2.png | kontrola-vymery.webp |
| 3D model.png | model-pole.webp |
| Vložený obrázek.png | mereni-webodm.webp |

U zimního setkání ponechte zakryté obličeje podle upraveného PNG. Původní JPEG a pracovní soubor GIMP zachycují stejný výjev. Zdrojové soubory včetně českého zadání zůstávají mimo Git a pro sestavení nejsou potřeba.

Komponenty Photo a Gallery vygenerují více velikostí AVIF a WebP. Velký snímek se načítá až po otevření galerie. Bez JavaScriptu otevře odkaz přímo WebP. JPEG slouží jako záloha v běžném obsahu a jako náhled při sdílení.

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

Před přepnutím domény ověřte náhled na pages.dev. Pokud pro letodron.cz běží jiný projekt, nejprve zkontrolujte, kam je doména přiřazena. Produkční adresa pro kanonické odkazy, Open Graph, robots.txt a sitemap.xml je https://letodron.cz/. Při změně domény upravte také `astro.config.mjs`, `public/robots.txt`, testy a případné textové odkazy.

Pravidla v `public/_headers` nastavují bezpečnostní hlavičky, noindex pro doménu projektu pages.dev a roční cache pro soubory s obsahovým hashem. Po nasazení zkontrolujte adresu /, /robots.txt, /sitemap.xml a neexistující cestu s HTTP 404. Na vlastní doméně ověřte, že odpověď nemá noindex. Zkontrolujte také přímý odkaz na e-mail, zvlášť pokud je v Cloudflare zapnuté maskování e-mailových adres.

Dokumentace Cloudflare Pages k [nastavení buildu](https://developers.cloudflare.com/pages/configuration/build-configuration/), [verzím nástrojů](https://developers.cloudflare.com/pages/configuration/build-image/) a [hlavičkám odpovědí](https://developers.cloudflare.com/pages/configuration/headers/).
