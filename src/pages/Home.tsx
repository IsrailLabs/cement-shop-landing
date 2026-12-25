import Hero from "../components/Hero";
import Products from "../components/Products";
import Testimonials from "../components/Testimonials";
import TrustHighlights from "../components/TrustHighlights";
import About from "../components/About";
import Contact from "../components/Contact";
import {useEffect} from "react";


function Home() {

  useEffect(()=>{
    document.title = "Home | Ali Cement House"
  },[]);
  
  return (
    <>
      
      <main>
        <Hero />
        <TrustHighlights />
        <Products />
        <About />
        <Testimonials />
        <Contact />
        
        
      
      </main>
      {/* Your homepage sections */}
    </>
  );
}

export default Home;