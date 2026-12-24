import Header from "./components/Header";
import Hero from "./components/Hero";
import Products from "./components/Products";
import Testimonials from "./components/Testimonials";
import TrustHighlights from "./components/TrustHighlights";
import About from "./components/About";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <TrustHighlights />
        <Products />
        <About />
        <Testimonials />
        <Contact />
        <Footer />
        
      
      </main>
      {/* Your homepage sections */}
    </>
  );
}

export default App;