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

export default function Homepage() {
  return (
    <>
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
