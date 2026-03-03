import Navbar from './components/Navbar';
import Hero from './components/Hero';
import HowItWorks from './components/HowItWorks';
import LiveMarkets from './components/LiveMarkets';
import WhyUs from './components/WhyUs';
import ProductPreview from './components/ProductPreview';
import TrustSection from './components/TrustSection';
import FeeTable from './components/FeeTable';
import FAQ from './components/FAQ';
import FinalCTA from './components/FinalCTA';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen" style={{ background: '#0B1A2B' }}>
      <Navbar />
      <Hero />
      <HowItWorks />
      <LiveMarkets />
      <WhyUs />
      <ProductPreview />
      <TrustSection />
      <FeeTable />
      <FAQ />
      <FinalCTA />
      <Footer />

      {/* Sticky mobile CTA */}
      <div
        className="fixed bottom-0 left-0 right-0 z-40 p-4 md:hidden"
        style={{
          background: 'linear-gradient(0deg, rgba(11,26,43,0.98) 0%, rgba(11,26,43,0.7) 100%)',
          backdropFilter: 'blur(8px)',
        }}
      >
        <button className="btn-primary w-full py-3.5 text-base">
          Начать торговлю — бесплатно
        </button>
      </div>
    </div>
  );
}

export default App;

