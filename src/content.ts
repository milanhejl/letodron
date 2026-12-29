import hills from './assets/ranni-mlha.webp';
import church from './assets/kostel.webp';
import fort from './assets/opevneni.webp';
import opening from './assets/strilna.webp';
import roof from './assets/konstrukce.webp';
import boards from './assets/lavka.webp';
import detail from './assets/detail.webp';

export const contact = {
  name: 'Milan Hejl', email: 'milan@letodron.cz', ico: '64474534',
  phone: '+420 724 093 456', youtube: 'https://www.youtube.com/@MilanHejl',
};
export const navigation = [
  ['sluzby', 'Služby'], ['ukazky', 'Ukázky práce'], ['o-mne', 'O mně'], ['postup', 'Jak to probíhá'],
];
export const services = [
  { icon: 'camera', name: 'Letecké foto a video',
    description: 'Natočím video pro vaši obec nebo firmu, nafotím nemovitost k prodeji nebo zachytím svatbu či rodinnou oslavu z výšky.' },
  { icon: 'scan', name: 'Inspekční lety',
    description: 'Vyfotím střechu, okapy, komín i těžko dostupné části konstrukcí. Stav objektu si prohlédnete zblízka bez lešení nebo plošiny.' },
  { icon: 'map', name: 'Mapování a 3D modely',
    description: 'Z leteckých snímků sestavím přehlednou ortofotomapu pozemku či areálu nebo vytvořím jednoduchý 3D model stavby a terénu.' },
] as const;
export const steps = [
  ['Ozvete se mi', 'Zavolejte nebo napište, co chcete zachytit, kde a v jakém termínu. Probereme možnosti a domluvíme cenu.'],
  ['Naplánuji let', 'Ověřím podmínky v místě letu, zohledním počasí a v dohodnutém termínu pořídím potřebné záběry.'],
  ['Předám vám výsledek', 'Záběry zpracuji podle naší domluvy. Hotové fotografie, video, mapu či model vám předám digitálně.'],
];
const landscape = { src: hills, title: 'Ranní mlha', alt: 'Pruhy ranní mlhy mezi poli a vesnicí z výšky' };
const village = { src: church, title: 'Kostel v krajině', alt: 'Kamenný kostel se zelenou střechou na kraji obce' };
const inspection = { src: roof, title: 'Inspekce střechy', alt: 'Celkový pohled na plechovou střechu a ocelovou konstrukci s lávkou' };
export const slides = [landscape, village, inspection];
export const gallery = [
  village,
  { src: fort, title: 'Pohled na opevnění', alt: 'Betonový pěchotní srub s pancéřovým zvonem u lesa' },
  { src: opening, title: 'Detail střílny', alt: 'Záběr střílny v pancéřovém zvonu zblízka' },
  inspection,
  { src: boards, title: 'Kontrola lávky', alt: 'Pohled shora na prkna lávky nad střechou' },
  { src: detail, title: 'Detail konstrukce', alt: 'Detail poškozeného dřeva a ocelových nosníků nad krytinou' },
];
