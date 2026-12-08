import { catalogCategories, catalogProducts, type CatalogProduct } from '../../data/catalog';
import { usePageSEO } from '../../hooks/usePageSEO';
import styles from './Catalog.module.css';

const whatsappNumber = '593988770026';

function ProductCard({ product }: { product: CatalogProduct }) {
  const quoteMessage = `Hola InnovaRed, quiero cotizar ${product.commercialName} (${product.brandModel}).`;

  return (
    <article className={styles.productCard}>
      <img className={styles.productPhoto} src={product.photo} alt={product.commercialName} />
      <div className={styles.productContent}>
        <p className={styles.productCategory}>{product.category}</p>
        <h3 className={styles.productName}>{product.commercialName}</h3>
        <p className={styles.productBrand}>{product.brandModel}</p>
        <p className={styles.productDescription}>{product.description}</p>
        <ul className={styles.specifications}>
          {product.technicalSpecifications.map((specification) => (
            <li key={specification}>{specification}</li>
          ))}
        </ul>
        <p className={styles.availability}>{product.availability}</p>
        <a
          className={styles.quoteButton}
          href={`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(quoteMessage)}`}
          target="_blank"
          rel="noopener noreferrer"
        >
          Cotizar por WhatsApp
        </a>
      </div>
    </article>
  );
}

export function Catalog() {
  usePageSEO(
    'Venta de Computadoras, Cámaras y Equipos Tecnológicos en Cayambe | InnovaRed',
    'Catálogo de equipos tecnológicos de InnovaRed en Cayambe: cámaras, redes, computadoras, impresoras, telefonía y accesorios. Consulta disponibilidad por WhatsApp.',
  );

  return (
    <section className={styles.catalog} aria-labelledby="catalog-title">
      <div className={styles.container}>
        <header className={styles.header}>
          <p className={styles.eyebrow}>CATÁLOGO INNOVARED • CAYAMBE</p>
          <h1 className={styles.title} id="catalog-title">
            Equipos y tecnología para cada necesidad
          </h1>
          <p className={styles.description}>
            Explora nuestras categorías oficiales. El inventario se publicará una vez validadas e
            importadas las referencias reales; por ahora no se muestran precios ni existencias.
          </p>
        </header>

        <div className={styles.categoryGrid} aria-label="Categorías del catálogo">
          {catalogCategories.map((category) => (
            <div className={styles.categoryCard} key={category}>
              {category}
            </div>
          ))}
        </div>

        {catalogProducts.length > 0 ? (
          <div className={styles.productGrid}>
            {catalogProducts.map((product) => (
              <ProductCard key={`${product.category}-${product.commercialName}`} product={product} />
            ))}
          </div>
        ) : (
          <p className={styles.emptyState}>
            Catálogo de productos en preparación. Consulta con InnovaRed para recibir asesoría.
          </p>
        )}
      </div>
    </section>
  );
}
