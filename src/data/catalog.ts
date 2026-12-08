export const catalogCategories = [
  'Cámaras y seguridad electrónica',
  'Redes y telecomunicaciones',
  'Computadoras y laptops',
  'Componentes y repuestos informáticos',
  'Impresoras, tintas y suministros',
  'Celulares y telefonía',
  'Accesorios y periféricos',
] as const;

export type CatalogCategory = (typeof catalogCategories)[number];
export type ProductAvailability = 'Disponible' | 'Consultar stock';

export interface CatalogProduct {
  photo: string;
  commercialName: string;
  brandModel: string;
  description: string;
  technicalSpecifications: string[];
  availability: ProductAvailability;
  category: CatalogCategory;
}

export const catalogProducts: CatalogProduct[] = [];
