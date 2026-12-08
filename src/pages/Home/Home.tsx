import { usePageSEO } from '../../hooks/usePageSEO';
import { BrandsBanner } from './sections/BrandsBanner/BrandsBanner';
import { CorporateSolutions } from './sections/CorporateSolutions/CorporateSolutions';
import { Hero } from './sections/Hero/Hero';
import { LocationSection } from './sections/LocationSection/LocationSection';
import { ServicesSection } from './sections/ServicesSection/ServicesSection';

export function Home() {
  usePageSEO(
    'InnovaRed Cayambe | Soluciones Tecnológicas Integrales y Seguridad',
    'InnovaRed ofrece soluciones tecnológicas integrales en Cayambe para hogares, comercios, empresas, instituciones y florícolas: seguridad, redes, soporte técnico y desarrollo digital.',
  );

  return (
    <>
      <Hero />
      <ServicesSection />
      <CorporateSolutions />
      <BrandsBanner />
      <LocationSection />
    </>
  );
}
