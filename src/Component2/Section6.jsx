import React, { useState, useEffect, useRef } from "react";

export default function Section6() {
  const [count1, setCount1] = useState(27); 
  const [count2, setCount2] = useState(277); 
  const [count3, setCount3] = useState(66);
  const [count4, setCount4] = useState(2000); 
  const [startCounting, setStartCounting] = useState(false); 

  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setStartCounting(true); 
        }
      },
      { threshold: 0.5 } 
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current);
      }
    };
  }, []);

  useEffect(() => {
    if (!startCounting) return;

    const target1 = 37;
    const target2 = 327; 
    const target3 = 98; 
    const target4 = 6663; 

    const duration = 4000; 
    const interval = 50; 

    const increment1 = (target1 - 27) / (duration / interval);
    const increment2 = (target2 - 277) / (duration / interval);
    const increment3 = (target3 - 66) / (duration / interval);
    const increment4 = (target4 - 2000) / (duration / interval);

    const timer = setInterval(() => {
      setCount1((prev) => {
        if (prev >= target1) return target1;
        return prev + increment1;
      });

      setCount2((prev) => {
        if (prev >= target2) return target2;
        return prev + increment2;
      });

      setCount3((prev) => {
        if (prev >= target3) return target3;
        return prev + increment3;
      });

      setCount4((prev) => {
        if (prev >= target4) {
          clearInterval(timer);
          return target4;
        }
        return prev + increment4;
      });
    }, interval);

    return () => clearInterval(timer);
  }, [startCounting]); 

  return (
    <div ref={sectionRef}>
      <div className="xl:h-[100vh] lg:h-[140vh] md:h-[140vh] sm:h-[210vh] h-[170vh] lg:w-[100%] md:w-[100%] sm:w-[100%] w-[100%] xl:w-[100%]  xl:flex xl:justify-around xl:items-center  ">
        <div className="xl:w-[40%] lg:w-[90%] md:w-[90%] sm:w-[95%] w-[95%] text-center m-auto   ">
          {/* Parent 1 */}
          <div className="xl:w-[60%] lg:w-[100%] md:w-[100%]  m-auto sm:w-[100%] border  w-[80%]">
            <h1 className="xl:text-5xl lg:text-[38px] md:text-[36px] sm:text-[34px] text-[37px]  font-bold">
              Hundreds of Successful Internships & Countings
            </h1>
          </div>

          <div className="xl:w-[89%] lg:w-[100%] md:w-[100%] sm:w-[100%] w-[100%]   mt-12">
            <p className="text-[20px] text-[gray]">
              With a commitment to quality training and career advancement,
              we've empowered students from diverse backgrounds. Through
              structured Internship, hands-on projects, and expert mentorship,
              Ezitech Institute ensures that every student builds a solid
              foundation in IT.
            </p>
          </div>
        </div>
        {/* Parent 1 */}

        <div className="xl:w-[35%] lg:w-[90%]  md:w-[90%] sm:w-[90%] xl:mt-60  w-[95%] m-auto mt-24 xl:h-[50%] lg:h-[44%] md:h-[44%] sm:h-[60%] h-[60%] border  flex-wrap flex justify-around">
  {/* Parent 2 */}
  <div className="xl:h-[49%] lg:h-[49%] md:h-[49%] sm:h-[25%]  h-[25%] xl:w-[49%] lg:w-[49%] md:w-[49%] sm:w-[100%] w-[100%]  bg-gradient-to-b from-white to-gray-100 flex justify-center items-center flex-col shadow-lg">
    <span className="text-[50px] font-bold">{Math.round(count1)} +</span>
    <p className="text-xl font-bold">Industry MoUs</p>
  </div>

  <div className="xl:h-[49%] lg:h-[49%] md:h-[49%] sm:h-[25%] h-[25%] xl:w-[49%] lg:w-[49%] md:w-[49%] sm:w-[100%]  w-[100%] bg-gradient-to-b from-white to-gray-100 flex justify-center items-center flex-col shadow-lg">
    <span className="text-[50px] font-bold">{Math.round(count2)}</span>
    <p className="text-xl font-bold">Active Students</p>
  </div>

  <div className="xl:h-[49%] lg:h-[49%] md:h-[49%] sm:h-[25%] h-[25%] xl:w-[49%] lg:w-[49%] md:w-[49%] sm:w-[100%] w-[100%]  bg-gradient-to-b from-white to-gray-100 flex justify-center items-center flex-col shadow-lg">
    <span className="text-[50px] font-bold">{Math.round(count3)}%</span>
    <p className="text-xl font-bold">Positive Feedback</p>
  </div>

  <div className="xl:h-[49%] lg:h-[49%] md:h-[49%] sm:h-[25%] h-[25%] xl:w-[49%] lg:w-[49%] md:w-[49%] sm:w-[100%] w-[100%]  bg-gradient-to-b from-white to-gray-100 flex justify-center items-center flex-col shadow-lg">
    <span className="text-[50px] font-bold">{Math.round(count4)}</span>
    <p className="text-xl font-bold">Successful Graduates</p>
  </div>
</div>


        {/* Parent 2 */}
      </div>
    </div>
  );
}
