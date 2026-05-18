import { Hero } from '../components/Hero';
import { FeaturedProducts } from '../components/FeaturedProducts';
import { WhyChooseUs } from '../components/WhyChooseUs';
import { BeforeAfter } from '../components/BeforeAfter';
import { ContactForm } from '../components/ContactForm';

export function Home() {
  return (
    <>
      <Hero />
      <WhyChooseUs />
      <BeforeAfter />
      <FeaturedProducts />
      <ContactForm />
    </>
  );
}
