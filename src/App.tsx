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
import styles from './App.module.css';

function App() {
  const currentPath = window.location.pathname.replace(/\/+$/, '') || '/';

  return (
    <>
      <Navbar />
      <main className={styles.main}>
        {currentPath === '/nosotros' ? (
          <About />
        ) : currentPath === '/catalogo' ? (
          <Catalog />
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
