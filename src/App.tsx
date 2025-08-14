
import AboutSection from './component/AboutSection/AboutSection'
import BlogSection from './component/BlogSection/BlogSection';
import BrandSection from './component/BrandSection/BrandSection';
import ContactSection from './component/ContactStart/ContactStart';
import CtaSection from './component/ctaSection/CtaSection';
import FaqSection from './component/FAQSection/FacSection';
import FeatureSection from './component/FeatureSection/FeatureSection'
import FooterSection from './component/FooterSection/FooterSection';
import HeroSection from './component/Hero/HeroSection';
import Hero2 from './component/hero2/Hero2'
import Navbar from './component/Navbar/Navbar'
import PricingSection from './component/pricingSection/PricingSection';
import TeamSection from './component/TeamSection/TeamSection';
import TestimonialSection from './component/testimonialSection/testimoniaSection';
import BlogDetail from './Page/BlogDetail';
import BlogGridSection from './Page/BlogGridSection';
import ButtonUp from './UI/ButtonUp/ButonUp';
import MenuScroll from './UI/MenuScroll/MenuScroll';

function App() {
  const toggleDarkMode = () => {
  document.documentElement.classList.toggle('dark');
};

// Botón para cambiar tema

  return (
    <>
      <Navbar/>
      <HeroSection/>
      <FeatureSection/>
      <AboutSection/>
      <CtaSection/>
      <PricingSection/>
      <TestimonialSection/>
      <FaqSection/>
      <TeamSection/>
      <BlogSection/>
      <ContactSection/>
      <BrandSection/>
      <FooterSection/>
      <ButtonUp/>
      <MenuScroll/>

      {/* <BlogDetail/> */}

      
<button onClick={toggleDarkMode}>Cambiar tema</button>
      
      
    </>
  )
}

export default App
