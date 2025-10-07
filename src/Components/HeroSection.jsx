import React from 'react'
import Background from '../assets/Images/HeroImage.webp'

const HeroSection = () => {
    return (
        <div className='flex justify-center items-center relative h-[150vh] w-screen overflow-hidden px-4 sm:px-6 md:px-8 lg:px-10'>
            <img src={Background} alt="Background Image" className='block absolute bottom-0 left-0 h-full w-full object-cover object-center' />
         <span
        className="absolute  mt-40 justify-center top-70
        text-2xl uppercase text-Custom-Orange left-43 font-semibold z-10 text-center"
      >
        __
      </span>
      <h1
        className="absolute  justify-center top-74 left-50 mt-40
        text-md uppercase text-white font-semibold z-10 text-center"
      >
        hand car wash and detailing service
      </h1>
      <h1 className="absolute font-teko mt-45 top-70 mr-110 uppercase text-[#ff5f13] font-semibold text-[120px]">
        ADVANced
      </h1>
      <h1
        className="absolute mt-55 font-teko top-90 ml-20 uppercase font-semibold text-[120px] z-10 text-transparent"
        style={{
          WebkitTextStroke: "2px white",
          backgroundImage:
            "linear-gradient(to top, #ff5f13 50%, transparent 50%)",
          WebkitBackgroundClip: "text",
          backgroundClip: "text",
        }}
      >
        Construction
      </h1>
      <span
        className="absolute mt-50 justify-center top-140
        text-2xl uppercase text-Custom-Orange left-43 font-semibold z-10 text-center"
      >
        __
      </span>
      <h1
        className="absolute mt-50 justify-center top-144 left-50
        text-md uppercase text-white font-semibold z-10 text-center"
      >
        our service
      </h1>
        </div>
    )
}

export default HeroSection