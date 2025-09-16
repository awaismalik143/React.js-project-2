import React from 'react';
import hero from '../assets/01-1.jpg';
import { IoIosCall } from "react-icons/io";
import { FaEnvelope, FaMapMarkerAlt, FaFacebookF, FaBehance, FaLinkedinIn, FaYoutube } from "react-icons/fa";
import { IoLogoInstagram } from "react-icons/io";
import { Typewriter } from 'react-simple-typewriter';
import { CiSearch } from "react-icons/ci";
import { FaHeart } from "react-icons/fa6";
import img1 from '../assets/EZIBLOGS-DG-1024x222-1.png'
import img2 from '../assets/white-lgooo-01-1024x501-1.png'
import img3 from '../assets/white-ezipos-1024x223-1.png'


export default function Hero() {
    return (
        <div className='h-[max-content] w-[100%] overflow-hidden'>
            <div
                className="w-[100%] xl:h-[130vh] lg:h-[154vh] md:h-[100vh] sm:h-[100vh] h-[100vh]
                 backgroundimg xl:bg-[position:-320px_center] lg:bg-[position:-320px_center] md:bg-[position:-120px_center]  bg-no-repeat"
                style={{
                    backgroundImage: `url(${hero})`,
                    backgroundSize: 'cover',                  
                }}
            >
                <div className='h-[100%] w-[100%] bg-[#3678d59c] flex items-center flex-col'> {/* blue div on image */}
                    {/* Contact Section */}
                    <div className='xl:w-[85%] h-[max-content] xl:flex xl:visible lg:hidden md:hidden sm:hidden hidden  justify-between text-white my-5'>
                        <div className='flex justify-center items-center text-sm'>
                            <IoIosCall />
                            <p>+923455555396</p>
                        </div>
                        <div className='flex justify-center items-center text-sm '>
                            <FaEnvelope />
                            <p>INFO@EZITECH.ORG</p>
                        </div>
                        <div className='flex justify-center items-center text-sm '>
                            <FaMapMarkerAlt />
                            <p>WESTRIDE 1,OFFICE #304-G PESHAWAR ROAD,RAWALPINDI,PAKISTAN</p>
                        </div>
                        <div className='flex justify-between items-center w-[130px] text-xl'>
                            <FaFacebookF />
                            <IoLogoInstagram />
                            <FaBehance />
                            <FaLinkedinIn />
                            <FaYoutube />
                        </div>
                    </div>

                    {/* Typing Animation Section */}
                    <div className='flex flex-col xl:w-[57%] m-auto lg:w-[77%] md:w-[77%] justify-center items-center xl:h-[20%]
                     lg:h-[20%]  md:h-[23%] xl:mt-52 lg:mt-52   xl:text-5xl lg:text-5xl md:text-7xl sm:text-7xl text-6xl  font-bold text-white'>
                        {/* Line 1 Animation */}

                        <div className=' xl:w-[100%] lg:w-[100%] xl:flex lg:flex md:hidden sm:hidden hidden  '>
                        
                            <Typewriter
                                words={['Learn the fundamentals with our']}
                                loop={Infinity}
                                typeSpeed={70}
                                deleteSpeed={0}
                                delaySpeed={12000} 
                            />
                       
                        </div>

                        {/* Line 2 Animation */}
                        <div className='xl:h-[50px] mt-9'>
  <span className='text-[#00CBFF] flex'>
    <span className='text-white xl:flex lg:flex md:hidden sm:hidden hidden'>
      Expert in&nbsp; {/* Adding non-breaking space */}
    </span>
    <Typewriter
      words={['Web Design', 'Social Skills', 'Programming', 'Marketing']}
      loop={Infinity}
      cursor
      cursorStyle='|'
      typeSpeed={50}
      deleteSpeed={30}
      delaySpeed={2100}
    />
  </span>
</div>



                    </div>

                            <div className='xl:h-[60px] lg:h-[60px] md:h-[50px] sm:h-[50px] h-[47px]  xl:w-[38%] lg:w-[38%] md:w-[36%] sm:w-[45%] w-[60%] xl:flex lg:flex md:hidden sm:hidden hidden justify-center items-center relative xl:mt-14 lg:mt-14 md:mt-14 sm:mt-12 mt-12'>
                           <input type="text"
                             className='h-[100%] w-[100%] rounded-full pl-6' 
                             placeholder='Search Interships...'
                             
                             />
                           <CiSearch className='text-lg  absolute right-3 ' />
                             </div>

                                <div className=' mt-14'>

                             <div className='xl:flex lg:flex md:hidden sm:hidden hidden justify-center items-center'>
                                <p className='text-xl text-white'>Explore our more useful products </p>
                                <FaHeart className='text-[20px] text-white' />
                             </div>

                                <div className='xl:flex lg:flex md:hidden sm:hidden hidden w-[900px]  justify-between  items-center'  >
                                    <img src={img1}
                                     className='xl:h-[48px] lg:h-[48px] ' 
                                     alt="" />


                                    <img src={img3}
                                     className='xl:h-[38px] lg:h-[38px]' 
                                    alt="" /> 

                                        <div className=''>

                                   <img src={img2}
                                     className='xl:h-[149px] lg:h-[148px]'
                                    alt="" />
                                        </div>




                                </div>

                                </div>

                </div> {/* blue div on image */}
            </div>
        </div>
    );
}
