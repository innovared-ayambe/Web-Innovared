import { catalogSourceEntries } from './catalogSourceEntries';

export type CatalogCategoryId =
  | 'camaras'
  | 'seguridad'
  | 'redes'
  | 'impresion'
  | 'computacion'
  | 'telefonia'
  | 'cables'
  | 'componentes';

export interface CatalogCategory {
  id: CatalogCategoryId;
  name: string;
  shortName: string;
  description: string;
}

export interface CatalogProduct {
  id: string;
  name: string;
  model: string | null;
  category: CatalogCategoryId;
  price: number | null;
  specifications: string[];
  image: string | null;
}

export interface CatalogFromPage {
  pageId: string;
  label: string;
}

export const catalogCategories: CatalogCategory[] = [
  {
    id: 'camaras',
    name: 'Cámaras y Seguridad',
    shortName: 'Cámaras y seguridad',
    description: 'Cámaras, grabadores DVR/NVR y accesorios de videovigilancia.',
  },
  {
    id: 'seguridad',
    name: 'Seguridad, control de acceso y hogar inteligente',
    shortName: 'Control de acceso y hogar',
    description: 'Acceso, alarmas, videoporteros y automatización inteligente.',
  },
  {
    id: 'redes',
    name: 'Redes y conectividad',
    shortName: 'Redes y conectividad',
    description: 'Equipos y accesorios para redes domésticas y empresariales.',
  },
  {
    id: 'impresion',
    name: 'Impresión, tintas y suministros',
    shortName: 'Impresión y tintas',
    description: 'Impresoras, tintas, repuestos y consumibles de impresión.',
  },
  {
    id: 'computacion',
    name: 'Computación, periféricos y audio',
    shortName: 'Computación y audio',
    description: 'Periféricos, audio y accesorios para trabajar y entretenerte.',
  },
  {
    id: 'telefonia',
    name: 'Telefonía, cargadores y adaptadores',
    shortName: 'Telefonía y cargadores',
    description: 'Cargadores, energía portátil y accesorios para tus dispositivos.',
  },
  {
    id: 'cables',
    name: 'Cables, adaptadores y herramientas',
    shortName: 'Cables y adaptadores',
    description: 'Conexiones, adaptadores y herramientas para tus instalaciones.',
  },
  {
    id: 'componentes',
    name: 'Componentes y repuestos informáticos',
    shortName: 'Componentes y repuestos',
    description: 'Almacenamiento, memoria y repuestos para computadoras.',
  },
];

export const catalogProducts: CatalogProduct[] = catalogSourceEntries.map((entry) => ({
  ...entry,
  specifications: [],
  image: entry.image ?? null,
}));

export function isCatalogCategoryId(value: string): value is CatalogCategoryId {
  return catalogCategories.some((category) => category.id === value);
}

const catalogClassificationReviewIds = new Set<string>([
  "estacion-de-carga-forza-titan-t300-300w-2ac-6dc-r37-d",
  "proyector-epson-portatil-epiq-vision-flex-co-w01-r252-a",
  "proyector-epson-powerlite-e24-xga-3600-lumenes-3-r253-a",
  "proyector-epson-power-lite-118-3800-lumenes-xga-r254-a",
  "proyector-epson-powerlite-119w-3lcd-wxga-4000-lu-r255-a",
  "proyector-epson-power-lite-w49-3800l-wxga-1200x8-r256-a",
  "proyector-epson-power-w52-4000-lumenes-wxga-wifi-r257-a",
  "tcl-led-l55p635-55-4k-hdr-uhd-google-tv-dolby-au-r259-a",
  "tcl-led-l65p755-65-4k-hdr-google-tv-voice-comman-r260-a",
  "samsung-un32t4300apcze-32-pulgadas-serie-4-hmdi-r261-a",
  "lg-43lm6370psb-43-pulgadas-fhd-smart-tv-usb-wifi-r262-a",
  "samsung-un43au7000pcze-43-pulg-smart-tv-led-uhd-r263-a",
  "lg-55ur7800psb-55-pulgadas-smart-tv-4k-uhd-hdmi-r264-a",
  "lg-70ur7800psb-70-pulgadas-smart-tv-4k-uhd-hdmi-r265-a",
  "samsung-un70du7000pxpa-70-pulg-smart-tv-led-4k-u-r266-a",
  "lg-86ur8750psa-86-pulgadas-smartv-4k-uhd-hdmi-us-r267-a",
  "soporte-para-tv-xtech-xta-400-20-a-42-inclinacio-r268-a",
  "soporte-para-tv-klip-xtreme-ktm-010-32-a-70-r269-a",
  "soporte-para-tv-xtech-xta-475-32-a-70-giro-180-g-r270-a",
  "soporte-para-tv-de-55-a-90-fijo-klip-xtreme-ktm-r271-a",
  "soporte-para-tv-klip-xtreme-ktm-956-37-90in-tilt-r272-a",
  "soporte-klip-xtreme-monitor-kpm-311-13-32-comple-r273-a",
  "soporte-klip-xtreme-monitor-kpm-300-13-32-comple-r274-a",
  "soporte-para-klip-xtreme-monitor-y-laptop-13-a-3-r275-a",
  "mesa-de-madera-speedmind-3-niveles-r277-a",
  "silla-gaming-marvo-ch-106-black-red-2d-rotacion-r282-d",
  "silla-ejecutiva-xtratech-verona-giratoria-ergono-r283-d",
  "licencia-de-antivirus-eset-nod32-home-1-ano-para-r297-d",
  "licencia-antivirus-kaspersky-estandar-home-1ano-r298-d",
  "licencia-antivirus-kaspersky-plus-1ano-1-equipo-r299-d",
  "licencia-antivirus-kaspersky-safe-kinds-1ano-1-e-r300-d",
  "licencia-windows-11-pro-64-bit-espanol-sticker-r301-d",
]);

export const catalogClassificationReview: CatalogProduct[] = catalogProducts.filter(({ id }) =>
  catalogClassificationReviewIds.has(id),
);
