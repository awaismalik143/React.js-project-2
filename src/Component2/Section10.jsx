import React from 'react';
import img1 from '../assets/21-150x150.webp';

export default function Section10() {
  return (
    <div className="xl:h-[60vh] lg:h-[100vh] md:h-[90vh] sm:h-[90vh] h-[120vh] w-[100%]  flex justify-center items-center bg-gray-50">

      <div data-aos="zoom-in" className="xl:h-[80%] lg:h-[80%] md:h-[80%] sm:h-[80%] h-[90%] w-[100%] border  xl:flex  rounded-xl shadow-lg bg-white overflow-hidden">
        {/* Left Text Section */}
        <div className="flex flex-col m-auto justify-center items-center  gap-4 p-6 text-center w-[90%]">
          <h1 className="xl:text-[48px] lg:text-[48px] md:text-[40px] sm:text-[40px] text-[38px]  font-bold font-sans leading-tight text-gray-800">
            Ready to get started?
          </h1>
          <p className="text-[17px] text-gray-600 leading-relaxed">
            At Ezitech, we constantly push boundaries to deliver excellence. Our commitment to quality and innovation makes us your trusted partner for growth and success.
          </p>
        </div>


        {/* Right Button & Image Section */}
        <div className="xl:h-[100%] xl:w-[30%] lg:h-[40%] md:h-[45%] sm:h-[45%] h-[45%] flex m-auto flex-col justify-center 0 items-center relative">
          <button className="h-[60px] z-[1] w-[220px] bg-[#3275DB] text-white rounded-full font-semibold shadow-md hover:bg-[#285bb5] transition-all duration-300">
            GET STARTED NOW
          </button>
          <img src={img1} className="absolute  xl:top-[30%] lg:top-[20%] md:top-[10%] lg:left-[50%] md:left-[50%] sm:left-[50%] left-[50%]  rounded-full shadow-lg" alt="Logo" />
        </div>
      </div>
    </div>
  );
}
