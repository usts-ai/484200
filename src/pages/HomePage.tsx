import React from 'react';
import Header from '../components/Header';
import HeroSection from '../components/HeroSection';
import FeaturesSection from '../components/FeaturesSection';
import ProfessionalsSection from '../components/ProfessionalsSection';
import StatsSection from '../components/StatsSection';
import ProductsSection from '../components/ProductsSection';
import FormationsSection from '../components/FormationsSection';
import CTASection from '../components/CTASection';
import Footer from '../components/Footer';

const HomePage: React.FC = () => {
  return (
    <div className="min-h-screen bg-[#F5F5F5] overflow-x-hidden">
      <Header />
      <main>
        <HeroSection />
        <FeaturesSection />
        <ProfessionalsSection />
        <StatsSection />
        <ProductsSection />
        <FormationsSection />
        <CTASection />
      </main>
      <Footer />
    </div>
  );
};

export default HomePage;
