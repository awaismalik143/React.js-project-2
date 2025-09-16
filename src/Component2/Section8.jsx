import React, { useState, useRef } from 'react';
import data from '../DataSlider';

export default function Section8() {
  const [isDragging, setIsDragging] = useState(false);
  const [startX, setStartX] = useState(0);
  const [scrollLeft, setScrollLeft] = useState(0);
  const [isPaused, setIsPaused] = useState(false); 
  const sliderRef = useRef(null);

  const handleMouseDown = (e) => {
    setIsDragging(true);
    setIsPaused(true); 
    setStartX(e.pageX - sliderRef.current.offsetLeft);
    setScrollLeft(sliderRef.current.scrollLeft);
  };

  const handleMouseLeave = () => {
    setIsDragging(false);
    setIsPaused(false); 
  };

  const handleMouseUp = () => {
    setIsDragging(false);
    setIsPaused(false);
  };

  const handleMouseMove = (e) => {
    if (!isDragging) return;
    const x = e.pageX - sliderRef.current.offsetLeft;
    const walk = (x - startX) * 2; 
    sliderRef.current.scrollLeft = scrollLeft - walk;
  };

  return (
    <div>
      <div className="h-[150vh]  w-[100%] flex justify-center items-center flex-col overflow-hidden">
        <div className="xl:text-[48px] lg:text-[46px]  md:text-[46px] sm:text-[46px] text-[44px] font-[700] font-sans mb-6 text-center">
          <p>Alumni😍</p>
        </div>

        <div className="xl:w-[53%] lg:w-[73%] md:w-[80%]  sm:w-[90%] w-[80%] font-sans mt-6 text-[20px] text-center px-6 py-4 rounded-lg">
          <p>
            Our interns consistently share positive experiences, highlighting the
            practical skills and professional growth they achieve with us.
          </p>
        </div>

        {/* Slider */}
        <div className="xl:h-[42%] w-[100%] mt-10">
          <div
            ref={sliderRef}
            className="overflow-hidden w-[100%] flex justify-center items-center "
            onMouseDown={handleMouseDown}
            onMouseLeave={handleMouseLeave}
            onMouseUp={handleMouseUp}
            onMouseMove={handleMouseMove}
          >
            <div
              className="flex space-x-6 px-4 animate-slide"
              style={{
                animationPlayState: isPaused ? 'paused' : 'running', // Control animation
              }}
            >
              {data.map((ele, idx) => (
                <div
                  key={idx}
                  className="bg-white shadow-xl rounded-2xl p-6 flex-shrink-0 xl:w-[7%] lg:w-[7%] md:w-[7%] sm:w-[8%] w-[9%] cursor-grabbing h-[max-content] border-2 border-gray-300"
                >
                  <div className="flex items-center space-x-4 mb-4">
                    <img
                      src={ele.image}
                      alt={ele.name}
                      className="w-[20%] h-[20%] rounded-full object-cover border-2 border-gray-300"
                    />
                    <div>
                      <h3 className="text-lg font-semibold text-gray-800">{ele.name}</h3>
                      <p className="text-sm text-gray-500">{ele.work}</p>
                    </div>
                  </div>

                  {/* Paragraph */}
                  <div>
                    <p className="text-gray-700">{ele.para}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
        <p className='text-blue-300'>Still have a question? Browse documentation or submit a ticket.</p>
      </div>
    </div>
  );
}
