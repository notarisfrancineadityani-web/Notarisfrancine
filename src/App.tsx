import { ContactSection } from './components/ContactSection';
import { DocumentsSection } from './components/DocumentsSection';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HeritageValuesSection } from './components/HeritageValuesSection';
import { Hero } from './components/Hero';
import { ProfileSection } from './components/ProfileSection';
import { ServiceProcessSection } from './components/ServiceProcessSection';
import { ServicesSection } from './components/ServicesSection';
import { LanguageProvider } from './context/LanguageContext';

export default function App() {
  return (
    <LanguageProvider>
      <div className="min-h-screen bg-[#FCFBF8] text-[#171614]">
        <Header />
        <main>
          <Hero />
          <ProfileSection />
          <ServicesSection />
          <div className="border-t border-[#E4DED2] bg-[#F5F2EB]/70 px-5 pt-8 sm:px-8 sm:pt-10" aria-hidden="true">
            <div className="batik-divider mx-auto max-w-6xl" />
          </div>
          <HeritageValuesSection />
          <ServiceProcessSection />
          <DocumentsSection />
          <div className="border-t border-[#E4DED2] bg-[#FCFBF8] px-5 pt-8 sm:px-8 sm:pt-10" aria-hidden="true">
            <div className="batik-divider mx-auto max-w-6xl" />
          </div>
          <ContactSection />
        </main>
        <Footer />
      </div>
    </LanguageProvider>
  );
}
