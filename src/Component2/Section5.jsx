import React from 'react'
import img1 from '../assets/sem1.webp'
import img2 from '../assets/sem2.webp'
import img3 from '../assets/sem3.webp'



export default function Section5() {
  return (
    <div>
        <div className='h-[max-content] w-[100%] xl:pb-24  lg:pb-[500px] md:pb-[580px] sm:pb-[600px] pb-[200px]  '>
            
            
                    <div className='xl:h-[130vh] md:h-[130vh] sm:h-[130vh] h-[130v] w-[100%] xl:flex  '>


                        <div className=' xl:w-[56%] xl:h-[90%] md:h-[100%] sm:h-[100%] h-[100%] xl:relative  xl:flex lg:flex md:flex  '>

                            <img src={img1}
                            className='xl:h-[80%] rounded-lg lg:h-[365px] md:h-[50%] sm:h-[47%] h-[100%] xl:ml-0 lg:ml-12 md:ml-12 sm:ml-12  '
                            alt="" />


                                
                                    <img src={img2} className='xl:h-[65%] lg:h-[386px] md:h-[48%] sm:h-[50%]  xl:mt-0 lg:mt-60  md:mt-60 sm:mt-[-10%] xl:absolute     xl:z-[1] xl:top-[40%] xl:ml-0 lg:ml-16 md:ml-[3%] sm:ml-[34%]  xl:left-[40%] rounded-lg' alt="" />
                                
                                <img src={img3} className='xl:h-[250px] lg:h-[184px] md:h-[25%]    sm:h-[30%] xl:w-[auto] lg:w-[auto] md:w-[auto] sm:w-[auto] w-[100%] || rounded-lg xl:absolute xl:top-[10%] xl:mt-0 lg:mt-24 md:mt-24 sm:mt-[-70%]   xl:left-[65%] xl:ml-0 lg:ml-24 md:ml-[3%] sm:ml-[70%]  ' alt="" />

                        </div>



                        <div className=' xl:w-[44%] xl:h-[100%]  xl:flex lg:flex-col md:flex-col sm:flex-col flex-col flex justify-center items-center '>


                            <div className='xl:text-4xl lg:text-4xl md:text-4xl sm:text-4xl text-3xl  font-bold xl:ml-11 xl:mt-[250px] lg:mt-20 md:mt-20 sm:mt-20 mt-20 xl:w-[85%] lg:w-[75%] md:w-[85%] sm:w-[80%] text-center '>
                                <p>Empowering Connections in the Digital World</p>
                            </div>
                       

                        <div className=' xl:w-[90%] lg:w-[85%] md:w-[85%] sm:w-[85%] w-[85%] justify-center items-center flex flex-col   xl:mt-[40px] text-[#898C9A]'>

                            <p className='xl:text-[16px] font-bold xl:mt-0 lg:mt-11 md:mt-11 sm:mt-11 mt-11 text-center '>We equip future professionals with the essential tools to thrive in both traditional and digital IT landscapes.</p>
                       
                        <p className='xl:text-[19px] font-medium  xl:mt-14 lg:mt-11 md:mt-11 sm:mt-11 mt-11   text-[18px] text-center'>With years of experience and countless successful placements, Ezitech Institute has perfected a unique learning process that goes beyond theory. We delve deep into practical skills and real-world applications, helping students understand, connect, and excel in the ever-evolving tech market</p>
                       
                        <button className='h-[70px]  w-[180px] rounded-full xl:mt-10 lg:mt-10 md:mt-10 sm:mt-11 mt-11 text-white font-bold bg-[#3a75a5]'>More About us</button>
                        </div>


                                </div>



                    </div>
            
             </div>
    </div>
  )
}
