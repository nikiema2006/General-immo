import Header from './sections/Header';
import Hero from './sections/Hero';
import TrustedAdvisors from './sections/TrustedAdvisors';
import TrustedPartner from './sections/TrustedPartner';
import ExpertServices from './sections/ExpertServices';
import HomeLoans from './sections/HomeLoans';
import FeaturedProperties from './sections/FeaturedProperties';
import Testimonials from './sections/Testimonials';
import Contact from './sections/Contact';
import Footer from './sections/Footer';

function App() {
  return (
    <div className="min-h-screen w-full bg-burkina-light">
      <Header />
      <main>
        <Hero />
        <TrustedAdvisors />
        <TrustedPartner />
        <ExpertServices />
        <HomeLoans />
        <FeaturedProperties />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;
