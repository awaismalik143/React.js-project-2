
import Navbar from './Componets/Navbar'
import Hero from './Componets/Hero'
import Section2 from './Componets/Section2'
import Section3 from './Componets/Section3'
import 'aos/dist/aos.css'; 
import AOS from 'aos'; 
import React, { useEffect } from 'react';


export default function App() {
  useEffect(() => {
    AOS.init({
      duration: 1000,  
      easing: 'ease-in-out', 
      once: false, 
      offset: 150,  
    });
  }, []);
  

  return (
<div>
<div className=' '>
     
     <Navbar/>
     <Hero/>
     <Section2/>
     <Section3/>
     
   </div>
 
</div>
  )
}
