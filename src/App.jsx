import { useState, useEffect, useLayoutEffect } from 'react';
import { Menu, X, Phone, Mail, MapPin, Clock, Wrench } from 'lucide-react';
import OurService from './pages/OurService.jsx'
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ScrollSmoother } from "gsap/ScrollSmoother";
import gsap from 'gsap';
import AboutUs from './pages/aboutUs.jsx';
import HeroSection from './layouts/heroSectoin.jsx';
import Header from './layouts/header.jsx';
import StatsSection from './layouts/statsSection.jsx';
import Footer from './layouts/footer.jsx';

function App() {

useLayoutEffect(() => {
  gsap.registerPlugin(ScrollTrigger, ScrollSmoother);

  const ctx = gsap.context(() => {
    ScrollSmoother.create({
      wrapper: "#wrapper-block",
      content: "#wrapper-content",
      smooth: 2.5,
      smoothTouch: 0.1,
      effects: true
    });
  });

  return () => ctx.revert(); // <--- обязательно!
}, []);





  return (

    <div className="min-h-screen bg-zinc-950 text-white" id='wrapper-block'>
      <div id='wrapper-content'>

      <Header/>

      <HeroSection/>
      
      <OurService/>

      <StatsSection/>
        
      <AboutUs/>

      <Footer/>
    

    
      </div>
      
    </div>
  
);
}

export default App;
