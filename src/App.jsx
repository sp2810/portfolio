
import Navbar from "./component/layout/Navbar";

import Hero from "./section/Hero";
import About from "./section/About";
import Skills from "./section/Skills";
import Experience from "./section/Experience";
import Projects from "./section/Projects";
import Education from "./section/Education";
import Contact from "./section/Contact";
import Footer from "./component/layout/Footer";

function App() {
  return (
    <>
      <main className="w-full min-h-screen">
        <Hero />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <Education />
        <Contact />
      </main>

      <Footer />
    </>
  );
}
export default App;