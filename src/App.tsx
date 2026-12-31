import Nav from './sections/Nav';
import Hero from './sections/Hero';
import Work from './sections/Work';
import About from './sections/About';
import Experience from './sections/Experience';
import Contact from './sections/Contact';

export default function App() {
  return (
    <div className="grain relative min-h-screen bg-ink">
      <Nav />
      <main>
        <Hero />
        <Work />
        <About />
        <Experience />
        <Contact />
      </main>
    </div>
  );
}
