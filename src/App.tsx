import Backdrop from "./components/Backdrop";
import Nav from "./components/Nav";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import BackgroundSection from "./components/BackgroundSection";
import Projects from "./components/Projects";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

function App() {
  return (
    <>
      <Backdrop />
      <Nav />
      <main>
        <Hero />
        <About />
        <Skills />
        <BackgroundSection />
        <Projects />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

export default App;
