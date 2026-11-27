import Automation from "./component/Automation";
import Contact from "./component/Contact";
import Footer from "./component/Footer";
import Header from "./component/Header";
import Hero from "./component/Hero";
import Projects from "./component/Projects";
import Skills from "./component/Skills";
import BackToTop from "./component/ui/BackToTop";

export default function Home() {
  return (
    <>
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <Header />
      <main id="main" tabIndex={-1} style={{ outline: "none" }}>
        <Hero />
        <Skills />
        <Projects />
        <Automation />
        <Contact />
      </main>
      <Footer />
      <BackToTop />
    </>
  );
}
