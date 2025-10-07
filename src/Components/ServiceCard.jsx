import React from 'react'
import Image from '../assets/Images/Service1.webp'

const ServiceCard = (props) => {
    const data = props.data
    
  return (
    <div className='block group relative h-[400px] sm:h-[450px] md:h-[500px] lg:h-130 w-full sm:w-[85%] md:w-[45%] lg:w-100 bg-transparent'>
      <div className='block relative w-full lg:w-100 h-[250px] sm:h-[300px] md:h-[350px] lg:h-75 overflow-hidden'>
        <img src={data.thumbnail} alt="Thumbnail" className='block relative h-full w-full object-cover object-center' />
      </div>

      <h1 className='block relative text-[20px] sm:text-[22px] md:text-[24px] lg:text-[25px] hover:text-Custom-Orange duration-300 cursor-pointer tracking-tight mt-4 sm:mt-5 lg:mt-6 w-full sm:w-[90%] lg:w-[80%] font-Poppins font-semibold text-black ml-3 sm:ml-4 lg:ml-6'>
        Engineering techniques & implementation
      </h1>

      <div className='flex flex-row justify-start gap-3 sm:gap-4 lg:gap-5 items-center ml-3 sm:ml-4 lg:ml-6 mt-6 sm:mt-8 md:mt-3 lg:mt-10'>
        <p className='block relative text-[14px] sm:text-[15px] lg:text-[16px] font-Poppins text-black tracking-tight'>Read More</p>
        <div className='flex justify-center items-center relative h-8 w-8 sm:h-9 sm:w-9 lg:h-10 lg:w-10 bg-transparent duration-300 group-hover:bg-Custom-Orange group-hover:text-white text-black text-xl sm:text-2xl'>
            <i className="ri-add-line"></i>
        </div>
      </div>

      <span className='block absolute bottom-0 left-0 h-1 bg-Custom-Orange w-full'></span>
    </div>
  )
}

export default ServiceCard