import Navbar from '@/Components/Navbar/Navbar';
import Footer from '@/Components/Footer/Footer';

import HeroSection from '@/Sections/HeroSection';
import AboutSection from '@/Sections/AboutSection';
import ServicesSection from '@/Sections/ServicesSection';
import PortfolioSection from '@/Sections/PortfolioSection';

import TeamSection from '@/Sections/TeamSection';
import ContactSection from '@/Sections/ContactSection';

import {
    ActiveSectionProvider,
} from '@/Contexts/ActiveSectionContext';

export default function Home() {
    return (
        <ActiveSectionProvider>
            <Navbar />

            <HeroSection />
            <AboutSection />
            <ServicesSection />
            <PortfolioSection />
            <TeamSection />
            <ContactSection />

            <Footer />
        </ActiveSectionProvider>
    );
}