import React from "react"

import Navbar from "./components/Navbar"
import HeroSection from "./components/HeroSection"
import Nav from "./components/Nav"
import Hero from "./components/Hero"
import Feature from "./components/Feature"
import BentoGrid from "./components/BentoGrid"
import CustomerStory from "./components/CustomerStory"
import Pricing from "./components/Pricing"
import FAQs from "./components/FAQs"
import Footer from "./components/Footer"

function App() {


  return (
    
   <div>
    {/* <Nav />
    <Hero /> */}
     <Navbar />
     <HeroSection />
     <Feature /> 
     <BentoGrid />
     <CustomerStory />
     <Pricing />
     <div className="container">
      <h2 class="h2-style">FAQs</h2>
      <FAQs />
      
     </div>
     <Footer />
   </div>  
   
  )
}

export default App
