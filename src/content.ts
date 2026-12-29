import area from './assets/kontrola-vymery.webp';
import model from './assets/model-pole.webp';
import aerialMap from './assets/letecka-mapa.webp';
import measurement from './assets/mereni-webodm.webp';
import hills from './assets/ranni-mlha.webp';
import church from './assets/kostel.webp';
import winter from './assets/zimni-setkani.webp';
import fort from './assets/opevneni.webp';
import opening from './assets/strilna.webp';
import roof from './assets/konstrukce.webp';
import mechanism from './assets/mechanismus.webp';
import frame from './assets/inspekce.webp';
import boards from './assets/lavka.webp';
import detail from './assets/detail.webp';

export const contact = {
  name: 'Milan Hejl', email: 'milan@letodron.cz', ico: '64474534',
  phone: '+420 724 093 456', youtube: 'https://www.youtube.com/@MilanHejl',
};
export const phoneLink = 'tel:' + contact.phone.replaceAll(' ', '');
export const inquiry = (service: string) => 'mailto:' + contact.email + '?subject=' + encodeURIComponent('Poptávka – ' + service);
export const photos = {
  hills: { src: hills, title: 'Ranní mlha', alt: 'Pruhy ranní mlhy mezi poli a vesnicí z výšky' },
  church: { src: church, title: 'Kostel ve Vítochově', alt: 'Kamenný kostel se zelenou střechou ve Vítochově' },
  winter: { src: winter, title: 'Zimní setkání', alt: 'Pět lidí u bílé kapličky uprostřed zasněženého pole' },
  fort: { src: fort, title: 'Pohled na opevnění', alt: 'Betonový pěchotní srub s pancéřovým zvonem u lesa' },
  opening: { src: opening, title: 'Detail střílny', alt: 'Pohled zblízka do střílny v pancéřovém zvonu' },
  roof: { src: roof, title: 'Pohled na střechu', alt: 'Plechová střecha a ocelová konstrukce s lávkou' },
  mechanism: { src: mechanism, title: 'Pod okrajem krytiny', alt: 'Detail mechanismu pod okrajem vlnitého plechu' },
  frame: { src: frame, title: 'Ocelová konstrukce', alt: 'Pohled mezi ocelové nosníky a pochozí lávky nad krytinou' },
  boards: { src: boards, title: 'Kontrola lávky', alt: 'Pohled shora na prkna lávky nad střechou' },
  detail: { src: detail, title: 'Detail poškození', alt: 'Poškozené dřevo a ocelové nosníky nad krytinou' },
};
export type PhotoItem = typeof photos.hills;
export const mappingExamples = [
  { src: aerialMap, title: 'Pozemek v letecké mapě', alt: 'Letecký snímek pole zasazený do mapy mezi les a křižovatku polních cest' },
  { src: area, title: 'Kontrola výměry pole', alt: 'Vyznačená část pole s výměrou 2,8113 ha a obvodem 667,621 m ve WebODM' },
  { src: model, title: '3D model pozemku', alt: 'Šikmý pohled na prostorový model pole s cestami a stromy na okraji' },
  { src: measurement, title: 'Měření ve WebODM', alt: 'Barevné znázornění výšek s vyznačenou oblastí a výpočtem obvodu, plochy a objemu ve WebODM' },
];
export const slides = [photos.hills, photos.church, photos.roof];
export const landscapes = [photos.hills, photos.church, photos.winter];
export const architecture = [photos.fort, photos.opening];
export const inspections = [photos.roof, photos.mechanism, photos.frame, photos.boards, photos.detail];
export const videos = [
  { title: 'Meziříčko', date: '18. dubna 2026', length: '4:12', id: 'dQMgEXfAmt0' },
  { title: 'Letovice', date: 'Září 2025', length: '2:54', id: 'OHsLodVpIvA' },
];
export const steps = [
  ['Ozvete se mi', 'Zavolejte nebo napište, co chcete zachytit, kde a v jakém termínu. Probereme možnosti a domluvíme cenu.'],
  ['Naplánuji let', 'Ověřím podmínky v místě letu, zohledním počasí a v dohodnutém termínu pořídím potřebné záběry.'],
  ['Předám vám výsledek', 'Záběry zpracuji podle naší domluvy. Hotové fotografie, video, mapu či model vám předám digitálně.'],
];

export const services = [
  {
    slug: 'letecke-foto-video', icon: 'camera', name: 'Letecké foto a video',
    heading: 'Letecké fotografie a video', photo: photos.church,
    title: 'Letecké fotografie a video z dronu v okolí Letovic | Letodron',
    description: 'Nafotím nemovitost k prodeji, natočím propagační video pro obec či firmu nebo zachytím svatbu a rodinnou oslavu z výšky.',
    lead: 'Na jedné fotografii ukážu dům, zahradu i příjezdovou cestu. Ve videu vás provedu obcí od prvních střech až na náves. Záběry naplánuji podle toho, komu je chcete ukázat.',
    output: 'Výběr fotografií, jednotlivé záběry nebo sestříhané video',
    request: 'Poptat foto a video',
    uses: [
      ['Obce, spolky a firmy', 'Do videa pro obec můžeme zahrnout náměstí, sportoviště i okolní krajinu. Řemeslníkům nafotím dokončenou střechu nebo jinou práci do portfolia.'],
      ['Domy a pozemky', 'Pro zájemce o koupi zachytím polohu domu vůči sousedům, tvar zahrady i napojení na cestu. Doplním pohled shora o šikmé záběry stavby.'],
      ['Svatby a oslavy', 'Na svatbě, výročí nebo soukromé akci můžeme naplánovat společnou fotografii i krátký záběr místa, kde se rodina sešla.'],
    ],
    example: 'Od krajiny ke společné fotografii',
    caption: 'U krajiny nechávám v obraze cestu, která vede pohled do dálky. U skupinové fotky volím menší odstup, aby vynikli lidé i místo setkání.',
    prepare: 'Pošlete mi polohu, datum a seznam záběrů, které nechcete vynechat. Napište, zda výsledek využijete na webu, v inzerátu nebo na sociálních sítích. Podle toho domluvíme i orientaci obrazu.',
    delivery: 'Předem si vyberete fotografie, samostatné videoklipy pro vlastní střih nebo hotové video. Výběr i délku přizpůsobím účelu a výsledek předám digitálně.',
    pricing: 'Rozhoduje počet míst a záběrů, čas strávený na místě, cesta a rozsah střihu. U akce s pevným datem probereme předem i možnosti při špatném počasí.',
    faq: [
      ['Stačí mi na prodej domu fotografie?', 'Pokud potřebujete ukázat okolí domu a uspořádání pozemku, často postačí několik snímků z různých stran. Video se hodí, když chcete ukázat i příjezd nebo návaznost na okolí.'],
      ['Kdy naplánovat skupinovou fotografii?', 'Vyberte chvíli, kdy se hosté sejdou na jednom místě. Předem spolu projdeme prostor, odkud půjde skupinu dobře zachytit, a domluvíme čas s organizátorem.'],
      ['Můžu si video sestříhat sám?', 'Ano. Při domluvě mi řekněte, do jakého projektu záběry potřebujete. Vybereme vhodné záběry a způsob předání.'],
    ],
  },
  {
    slug: 'inspekcni-lety', icon: 'scan', name: 'Inspekční lety',
    heading: 'Inspekce střech a konstrukcí', photo: photos.roof,
    title: 'Inspekce střech, okapů a komínů dronem | Letodron Letovice',
    description: 'Vyfotím krytinu, okapy, komín i těžko dostupné části konstrukcí. Stav objektu si prohlédnete zblízka bez lešení nebo plošiny.',
    lead: 'Když ze země nevidíte za hranu střechy, pošlu tam kameru dronu. Zachytím celek i jednotlivé detaily, abyste mohli řemeslníkovi ukázat, které místo potřebujete prověřit.',
    output: 'Přehledové snímky a podrobné fotografie vybraných míst',
    request: 'Poptat inspekci',
    uses: [
      ['Střecha a krytina', 'Po větru nebo před opravou nafotím plochu střechy, hřeben, okraje i místa kolem prostupů. Zaměřím se na část, která vás zajímá.'],
      ['Okapy a komíny', 'Z vhodného úhlu zachytím vnitřek viditelné části žlabu, napojení na svod nebo povrch komína a jeho okolí.'],
      ['Lávky a konstrukce', 'U areálu nebo haly pořídím orientační snímky nosníků, spojů a pochozích částí. K nim přidám bližší pohledy na vybrané prvky.'],
    ],
    example: 'Kde přesně je poškozené prkno?',
    caption: 'Na celkovém snímku je vidět poloha lávky mezi nosníky. Druhý záběr ukazuje uspořádání prken a poslední zachycuje detail dřeva. Společně pomohou při domluvě opravy.',
    prepare: 'Pošlete adresu a popis místa. Pomůže i fotografie ze země se zakroužkovaným detailem. U provozovny doplňte, kdy je kolem objektu nejméně pohybu.',
    delivery: 'Dostanete digitální fotografie celku a dohodnutých detailů. Můžete je předat majiteli, správci nebo řemeslníkovi. Odborné posouzení stavu a návrh opravy patří příslušnému specialistovi.',
    pricing: 'U malé střechy záleží hlavně na dostupnosti a počtu detailů. U většího areálu přibývají přesuny mezi budovami a čas na roztřídění záběrů. Termín přizpůsobím větru, světlu a provozu.',
    faq: [
      ['Uvidím z fotografií, kudy zatéká?', 'Snímky mohou ukázat například posunutou krytinu nebo viditelné poškození. Pod krytinu kamera nevidí, takže příčinu zatékání nemusí být možné určit.'],
      ['Musím zajistit plošinu?', 'Pro pořízení leteckých snímků ji nepotřebuji. Před letem ale ověřím, zda mám na požadované místo výhled a kolem objektu dostatek prostoru.'],
      ['Lze stejná místa vyfotit i po opravě?', 'Ano, při domluvě mi pošlete původní snímky. Podle nich vyberu podobné úhly, aby šly oba stavy snáze porovnat.'],
    ],
  },
  {
    slug: 'mapovani-3d-modely', icon: 'map', name: 'Mapování a 3D modely',
    heading: 'Mapování a 3D modely', photo: mappingExamples[2],
    title: 'Mapování dronem, ortofotomapy a 3D modely | Letodron',
    description: 'Z překrývajících se leteckých snímků vytvořím jednoduchou ortofotomapu pozemku či areálu nebo základní 3D model objektu a terénu.',
    lead: 'Potřebujete ukázat, jak na sebe navazují cesty a budovy, nebo si stavbu prohlédnout ze stran? Podle účelu připravím plošný přehled nebo prostorový model.',
    output: '2D ortofotomapa nebo základní 3D model z fotografií',
    request: 'Poptat mapování',
    uses: [
      ['Pozemek v souvislostech', 'Na ortofotomapě můžete ukázat, kudy vede cesta, kde stojí budovy a jak je mezi nimi rozložená zeleň.'],
      ['Obecní a firemní areály', 'Pro poradu nebo plánování údržby připravím souvislý pohled na více budov, přístupové cesty a volné plochy.'],
      ['Objekty a terén', 'Záběry z více stran umožní sestavit základní 3D model. Uplatní se tam, kde chcete ukázat tvar stavby nebo členitost terénu.'],
    ],
    example: 'Jeden pozemek, čtyři výstupy',
    caption: 'Ortofotomapa spojuje snímky do jednoho pohledu shora s upravenou perspektivou. Pro 3D model přidám i šikmé záběry. Program hledá stejné body na více fotografiích a odhaduje jejich polohu v prostoru. Tomuto postupu se říká fotogrammetrie.',
    prepare: 'Do snímku mapy zakreslete přibližný obvod plochy. Napište, které objekty mají být vidět a jestli chcete výsledek vytisknout, ukázat na obrazovce nebo použít v konkrétním programu.',
    delivery: 'Podle zadání připravím digitální ortofotomapu nebo jednoduchý prostorový model. Formát souboru domluvíme předem podle toho, kde ho budete otevírat.',
    pricing: 'Cenu ovlivní rozloha, členitost objektů a podrobnost výstupu. U modelu počítám i se záběry ze stran a s časem na zpracování. Pro snímkování hledám termín s rovnoměrným světlem.',
    faq: [
      ['Jak se liší ortofotomapa od jedné fotografie?', 'Na běžné šikmé fotce se vzdálenější části zmenšují. U ortofotomapy se více snímků spojí a upraví tak, aby vznikl přehledný pohled na celou plochu shora.'],
      ['Můžu podle mapy určit hranici parcely?', 'Moje výstupy slouží pro orientaci a prezentaci. Přesné vytyčení hranic nebo geodetické zaměření nenabízím.'],
      ['Co se stane, když část pozemku zakrývají stromy?', 'Model vychází z toho, co je na fotografiích skutečně vidět. Pokud potřebujete zachytit terén pod korunami, probereme možnost focení v období bez listí.'],
    ],
  },
] as const;
export type Service = (typeof services)[number];
export const servicePath = (service: Service) => '/sluzby/' + service.slug + '/';
export const navigation = [
  ['/', 'Úvod'], ['/sluzby/', 'Služby'], ['/ukazky/', 'Ukázky práce'], ['/o-mne/', 'O mně'], ['/kontakt/', 'Kontakt'],
] as const;
export const routes = [...navigation.map(([href]) => href), ...services.map(servicePath)];
