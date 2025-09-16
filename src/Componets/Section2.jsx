import React, { useEffect, useRef } from 'react';

import img1 from '../assets/express-js.png';
import img2 from '../assets/flutter-1.png';
import img3 from '../assets/game-maker-2.png';
import img4 from '../assets/laravel.png';
import img5 from '../assets/nodejs.png';
import img6 from '../assets/react.png';
import img7 from '../assets/unreal-engine-1.png';
import img8 from '../assets/wordpress-1.png';
import img9 from '../assets/yoast.png';

export default function Section2() {
  const sliderRef = useRef(null);
  const animationRef = useRef(null);
  let start = 0;

  useEffect(() => {
    const slider = sliderRef.current;

    const speed = 0.2; // Scroll speed
    const totalWidth = slider.scrollWidth / 2;

    const animateSlider = () => {
      if (slider) {
        start -= speed;

        if (Math.abs(start) >= totalWidth) {
          slider.style.transition = 'none';
          start = 0;
        } else {
          slider.style.transition = 'transform 0.10s linear';
        }

        slider.style.transform = `translateX(${start}px)`;
      }

      animationRef.current = requestAnimationFrame(animateSlider);
    };

    animateSlider();
    return () => cancelAnimationFrame(animationRef.current);
  }, []);

  return (
    <div className="w-[100%] h-[90px] overflow-hidden relative flex items-center bg-white">
      <div
        ref={sliderRef}
        className="flex justify-between w-[200%] absolute transition-transform will-change-transform"
      >
        {/* Images */}
        <img src={img1} className="h-[26px] ml-6" alt="Express JS" />
        <img src={img2} className="h-[26px] ml-6" alt="Flutter" />
        <img src={img3} className="h-[26px] ml-6" alt="Game Maker" />
        <img src={img4} className="h-[26px] ml-6" alt="Laravel" />
        <img src={img5} className="h-[26px] ml-6" alt="Node JS" />
        <img src={img6} className="h-[26px] ml-6" alt="React" />
        <img src={img7} className="h-[26px] ml-6" alt="Unreal Engine" />
        <img src={img8} className="h-[26px] ml-6" alt="WordPress" />
        <img src={img9} className="h-[26px] ml-6" alt="Yoast" />
        {/* Duplicate images */}
        <img src={img1} className="h-[26px]" alt="Express JS" />
        <img src={img2} className="h-[26px]" alt="Flutter" />
        <img src={img3} className="h-[26px]" alt="Game Maker" />
        <img src={img4} className="h-[26px]" alt="Laravel" />
        <img src={img5} className="h-[26px]" alt="Node JS" />
        <img src={img6} className="h-[26px]" alt="React" />
        <img src={img7} className="h-[26px]" alt="Unreal Engine" />
        <img src={img8} className="h-[26px]" alt="WordPress" />
        <img src={img9} className="h-[26px]" alt="Yoast" />
      </div>
    </div>
  );
}
