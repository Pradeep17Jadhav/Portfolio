import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import Marquee from '../components/Marquee';
import Footer from '../components/Footer';
import About from '../sections/About';
import Experience from '../sections/Experience';
import Recommendations from '../sections/Recommendations';
import Skills from '../sections/Skills';
import Projects from '../sections/Projects';
import Certificates from '../sections/Certificates';
import Life from '../sections/Life';
import Contact from '../sections/Contact';
import { marqueeItems } from '../data/profile';
import { structuredData, toJsonLd } from '../lib/structuredData';

export const metadata = {
  alternates: { canonical: '/', types: { 'text/plain': '/llms.txt' } },
};

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: toJsonLd(structuredData()) }}
      />
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Navbar />
      <main id="main">
        <Hero />
        <Marquee items={marqueeItems} />
        <About />
        <Experience />
        <Recommendations />
        <Skills />
        <Projects />
        <Certificates />
        <Life />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
