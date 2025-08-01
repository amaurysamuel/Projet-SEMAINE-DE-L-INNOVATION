import React from 'react';
import Layout from '../components/Layout/Layout';
import Hero from '../components/Home/Hero';
import FeaturedDestinations from '../components/Home/FeaturedDestinations';
import EcoFeatures from '../components/Home/EcoFeatures';
import Testimonials from '../components/Home/Testimonials';
import Newsletter from '../components/Home/Newsletter';
import CTASection from '../components/Home/CTASection';

const HomePage: React.FC = () => {
  return (
    <Layout>
      <Hero />
      <FeaturedDestinations />
      <EcoFeatures />
      <Testimonials />
      <CTASection />
      <Newsletter />
    </Layout>
  );
};

export default HomePage;