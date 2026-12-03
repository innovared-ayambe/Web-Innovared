import styles from './BrandsBanner.module.css';

const brands = ['Hikvision', 'Ubiquiti', 'MikroTik', 'Cisco', 'TP-Link', 'Dahua'];

export function BrandsBanner() {
  return (
    <section className={styles.banner} aria-labelledby="brands-title">
      <div className={styles.container}>
        <h2 className={styles.title} id="brands-title">
          MARCAS Y TECNOLOGÍAS CON LAS QUE TRABAJAMOS
        </h2>
        <ul className={styles.brandList} aria-label="Marcas tecnológicas">
          {brands.map((brand) => (
            <li className={styles.brand} key={brand}>
              {brand}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
