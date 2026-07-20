import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Facilities from "./components/Facilities";
import Teachers from "./components/Teachers";
import Testimonials  from "./components/Testimonials";
import Alumni from "./components/Alumni";
import Gallery from "./components/Gallery";
import Contact from "./components/contact";

function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <About />
      <Facilities />
      <Teachers/>
      <Testimonials/>
      <Alumni/>
      <Gallery/>
      <Contact/>
    </>
  );
}

export default App;