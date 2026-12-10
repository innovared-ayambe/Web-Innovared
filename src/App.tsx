import { Navbar } from './components/Navbar/Navbar';
import { Footer } from './components/Footer/Footer';
import { FloatingContact } from './components/FloatingContact/FloatingContact';
import { Home } from './pages/Home/Home';
import { About } from './pages/About/About';
import { Installations } from './pages/Installations/Installations';
import { Networks } from './pages/Networks/Networks';
import { TechSupport } from './pages/TechSupport/TechSupport';
import { WebDesign } from './pages/WebDesign/WebDesign';
import { Catalog } from './pages/Catalog/Catalog';
import { Contact } from './pages/Contact/Contact';
import { isCatalogCategoryId, type CatalogCategoryId } from './data/catalog';
import styles from './App.module.css';

function App() {
  const currentPath = window.location.pathname.replace(/\/+$/, '') || '/';
  const searchParams = new URLSearchParams(window.location.search);
  const categoryParam = searchParams.get('category');
  const initialCategory: CatalogCategoryId | 'all' =
    categoryParam && isCatalogCategoryId(categoryParam) ? categoryParam : 'all';
  const sourcePages = {
    installations: { pageId: 'installations', label: 'Instalaciones' },
    networks: { pageId: 'networks', label: 'Redes' },
    'tech-support': { pageId: 'tech-support', label: 'Servicio Técnico' },
  };
  const sourcePage = searchParams.get('from');
  const fromPage =
    sourcePage === 'installations' ||
    sourcePage === 'networks' ||
    sourcePage === 'tech-support'
      ? sourcePages[sourcePage]
      : null;

  return (
    <>
      <Navbar />
      <main className={styles.main}>
        {currentPath === '/nosotros' ? (
          <About />
        ) : currentPath === '/contacto' ? (
          <Contact />
        ) : currentPath === '/catalogo' ? (
          <Catalog initialCategory={initialCategory} fromPage={fromPage} />
        ) : currentPath === '/instalaciones' ? (
          <Installations />
        ) : currentPath === '/redes' ? (
          <Networks />
        ) : currentPath === '/servicio-tecnico' ? (
          <TechSupport />
        ) : currentPath === '/diseno-web' ? (
          <WebDesign />
        ) : (
          <Home />
        )}
      </main>
      <Footer />
      <FloatingContact />
    </>
  );
}

export default App;
