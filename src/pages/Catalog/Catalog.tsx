import { useState } from 'react';
import {
  catalogCategories,
  catalogProducts,
  type CatalogCategoryId,
  type CatalogFromPage,
  type CatalogProduct,
} from '../../data/catalog';
import { usePageSEO } from '../../hooks/usePageSEO';
import styles from './Catalog.module.css';

const whatsappNumber = '593988770026';

const sourcePagePaths: Record<string, string> = {
  installations: '/instalaciones',
  networks: '/redes',
  'tech-support': '/servicio-tecnico',
};

function CategoryIcon({ category }: { category: CatalogCategoryId }) {
  let icon = <><rect x="3" y="6" width="18" height="12" rx="2" /><path d="M8 21h8m-4-3v3" /></>;

  if (category === 'camaras') {
    icon = <><path d="M4 8.5A2.5 2.5 0 0 1 6.5 6h7A2.5 2.5 0 0 1 16 8.5v7a2.5 2.5 0 0 1-2.5 2.5h-7A2.5 2.5 0 0 1 4 15.5z" /><path d="m16 10 4-2v8l-4-2" /><circle cx="10" cy="12" r="2" /></>;
  } else if (category === 'seguridad') {
    icon = <><path d="M12 3 19 6v5c0 4.5-3 7.7-7 10-4-2.3-7-5.5-7-10V6z" /><path d="m9 12 2 2 4-4" /></>;
  } else if (category === 'redes') {
    icon = <><circle cx="12" cy="5" r="2.5" /><circle cx="5" cy="18" r="2.5" /><circle cx="19" cy="18" r="2.5" /><path d="m10.7 7.2-4.4 8.6m7-8.6 4.4 8.6M7.5 18h9" /></>;
  } else if (category === 'impresion') {
    icon = <><path d="M6 8V3h12v5M6 17H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2" /><path d="M6 14h12v7H6zM17 11h.01" /></>;
  } else if (category === 'telefonia') {
    icon = <><rect x="7" y="2.5" width="10" height="19" rx="2" /><path d="M10 5h4m-3 13h2" /></>;
  } else if (category === 'cables') {
    icon = <><path d="M8 7V3m8 4V3M6 7h12v4a6 6 0 0 1-12 0zM12 17v4" /></>;
  } else if (category === 'componentes') {
    icon = <><rect x="5" y="5" width="14" height="14" rx="2" /><path d="M9 9h6v6H9zM9 2v3m6-3v3M9 19v3m6-3v3M2 9h3m-3 6h3m14-6h3m-3 6h3" /></>;
  }

  return (
    <svg
      className={styles.placeholderIcon}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {icon}
    </svg>
  );
}

function WhatsAppIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M20 11.5a8 8 0 0 1-11.8 7L4 20l1.5-4A8 8 0 1 1 20 11.5Z" />
      <path d="m8.2 7.5 1.8-.3 1.2 2.5-1.1.9c.6 1.2 1.5 2.1 2.8 2.7l.9-1.1 2.5 1.2-.3 1.8c-.1.5-.6.9-1.1.8-4.1-.7-7.3-3.9-8-8-.1-.5.3-1 .8-1.1Z" />
    </svg>
  );
}

function ProductCard({ product }: { product: CatalogProduct }) {
  const [imageFailed, setImageFailed] = useState(false);
  const productModel = product.model ? ` (Modelo: ${product.model})` : '';
  const quoteMessage =
    product.price === null
      ? `Hola InnovaRed, ¿el ${product.name}${productModel} sigue disponible y cuál es su precio?`
      : `Hola InnovaRed, ¿el ${product.name}${productModel} sigue disponible a $${product.price.toFixed(2)}?`;
  const showImage = product.image && !imageFailed;

  return (
    <article className={styles.productCard}>
      <div className={styles.imageFrame}>
        {showImage ? (
          <img
            className={styles.productImage}
            src={product.image ?? undefined}
            alt={product.name}
            onError={() => setImageFailed(true)}
          />
        ) : (
          <div className={styles.imagePlaceholder}>
            <CategoryIcon category={product.category} />
            <span>Espacio para foto del producto</span>
          </div>
        )}
      </div>
      <div className={styles.productContent}>
        <p className={styles.productCategory}>
          {catalogCategories.find((category) => category.id === product.category)?.shortName}
        </p>
        <h3 className={styles.productName}>{product.name}</h3>
        {product.model !== null && (
          <p className={styles.productModel}>Modelo: {product.model}</p>
        )}
        {product.price === null ? (
          <p className={styles.priceInquiry}>Consultar por WhatsApp</p>
        ) : (
          <p className={styles.referencePrice}>
            <span>Precio referencial</span>
            <strong>${product.price.toFixed(2)}</strong>
          </p>
        )}
        <a
          className={styles.quoteButton}
          href={`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(quoteMessage)}`}
          target="_blank"
          rel="noopener noreferrer"
        >
          <WhatsAppIcon />
          Consultar precio por WhatsApp
        </a>
      </div>
    </article>
  );
}

interface CatalogProps {
  initialCategory?: CatalogCategoryId | 'all';
  fromPage?: CatalogFromPage | null;
}

export function Catalog({ initialCategory = 'all', fromPage = null }: CatalogProps) {
  const [selectedCategory, setSelectedCategory] =
    useState<CatalogCategoryId | 'all'>(initialCategory);
  const [search, setSearch] = useState('');
  const normalizedSearch = search.trim().toLocaleLowerCase('es');
  const filteredProducts = catalogProducts.filter((product) => {
    const matchesCategory = selectedCategory === 'all' || product.category === selectedCategory;
    const matchesSearch =
      !normalizedSearch ||
      `${product.name} ${product.model ?? ''}`.toLocaleLowerCase('es').includes(normalizedSearch);
    return matchesCategory && matchesSearch;
  });
  const visibleCategories =
    selectedCategory === 'all'
      ? catalogCategories
      : catalogCategories.filter((category) => category.id === selectedCategory);

  usePageSEO(
    'Catálogo de equipos tecnológicos de InnovaRed en Cayambe | InnovaRed',
    'Consulta cámaras, redes, computación, impresión, telefonía y accesorios disponibles en InnovaRed Cayambe. Pregunta precios, disponibilidad y compatibilidad por WhatsApp.',
  );

  return (
    <section className={styles.catalog} aria-labelledby="catalog-title">
      <div className={styles.container}>
        {fromPage && (
          <nav className={styles.contextNavigation} aria-label="Navegación contextual">
            <a className={styles.backLink} href={sourcePagePaths[fromPage.pageId] ?? '/'}>
              <span aria-hidden="true">←</span> Volver a {fromPage.label}
            </a>
            <button
              className={styles.allCatalogButton}
              type="button"
              onClick={() => setSelectedCategory('all')}
            >
              Ver todo el catálogo
            </button>
          </nav>
        )}

        <header className={styles.header}>
          <p className={styles.eyebrow}>CATÁLOGO DE PRODUCTOS • CAYAMBE</p>
          <h1 className={styles.title} id="catalog-title">
            Equipos, Conectividad y Tecnología
          </h1>
          <p className={styles.description}>
            Consulta precios actualizados, disponibilidad y compatibilidad directamente con nuestro
            equipo.
          </p>
        </header>

        <div className={styles.catalogControls}>
          <label className={styles.searchBox}>
            <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <circle cx="11" cy="11" r="7" />
              <path d="m16 16 4 4" />
            </svg>
            <span className={styles.visuallyHidden}>Buscar producto por nombre o modelo</span>
            <input
              type="search"
              value={search}
              onChange={(event) => setSearch(event.currentTarget.value)}
              placeholder="Buscar por nombre o modelo..."
            />
          </label>
          <div className={styles.categoryTabs} role="group" aria-label="Filtrar por categoría">
            <button
              className={`${styles.categoryTab} ${
                selectedCategory === 'all' ? styles.categoryTabActive : ''
              }`}
              type="button"
              aria-pressed={selectedCategory === 'all'}
              onClick={() => setSelectedCategory('all')}
            >
              Todas
            </button>
            {catalogCategories.map((category) => (
              <button
                className={`${styles.categoryTab} ${
                  selectedCategory === category.id ? styles.categoryTabActive : ''
                }`}
                type="button"
                key={category.id}
                aria-pressed={selectedCategory === category.id}
                onClick={() => setSelectedCategory(category.id)}
              >
                {category.shortName}
              </button>
            ))}
          </div>
        </div>

        {filteredProducts.length > 0 ? (
          <div className={styles.sections}>
            {visibleCategories.map((category) => {
              const products = filteredProducts.filter(
                (product) => product.category === category.id,
              );
              if (products.length === 0) return null;

              return (
                <section className={styles.categorySection} key={category.id}>
                  <header className={styles.sectionHeader}>
                    <div>
                      <h2>{category.name}</h2>
                      <p>{category.description}</p>
                    </div>
                    <span className={styles.productCount}>
                      {products.length} {products.length === 1 ? 'producto' : 'productos'}
                    </span>
                  </header>
                  <div className={styles.productGrid}>
                    {products.map((product) => (
                      <ProductCard key={product.id} product={product} />
                    ))}
                  </div>
                </section>
              );
            })}
          </div>
        ) : (
          <p className={styles.emptyState} role="status">
            No encontramos productos que coincidan con tu búsqueda. Prueba otro nombre o modelo.
          </p>
        )}
      </div>
    </section>
  );
}
