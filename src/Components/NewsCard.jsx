import React from 'react'
import Image from '../assets/Images/News1.webp'

const NewsCard = (props) => {
  return (
    <div className='block relative pb-6 sm:pb-8 md:pb-10 w-full sm:w-[80%] md:w-[70%] lg:w-155 bg-Custom-Blue-Two'>
      <img src={props.data.thumbnail} alt="Thumbnail" className='block relative w-full' />

      <div className='flex justify-center items-center absolute top-0 left-0 h-16 w-20 sm:h-20 sm:w-24 md:h-24 md:w-30 bg-Custom-Orange'>
        <div className='block relative box-border'>
            <h1 className='block relative text-2xl sm:text-2xl md:text-3xl text-center font-Barlow-Sans text-white font-medium'>24</h1>
            <h2 className='block relative text-base sm:text-base md:text-lg text-center font-Barlow-Sans text-white font-light'>Now</h2>
        </div>
      </div>

      <div className='block relative w-full px-6 sm:px-10 md:px-12 lg:px-16 pt-6 sm:pt-8 md:pt-10'>
        <div className='flex flex-row justify-start items-center gap-4'>
            <span className='block relative h-5 w-[1px] bg-white/60'></span>
            <p className='block relative text-white/60 text-sm md:text-md font-Roboto font-light'>Properties</p>
        </div>

        <h1 className='block relative text-xl sm:text-2xl md:text-[26px] w-full sm:w-[95%] md:w-[90%] leading-tight mt-4 sm:mt-5 md:mt-6 font-bold text-white hover:text-Custom-Orange duration-300 cursor-pointer font-Barlow-Sans'>Footprints in Time is perfect House in Kurashiki</h1>
      
        <button className='flex group relative justify-center cursor-pointer items-center gap-1 box-border text-sm md:text-md mt-6 sm:mt-7 md:mt-8 bg-transparent text-Custom-Orange font-Barlow-Sans'>
            READ MORE
            <i className="ri-arrow-right-double-line text-sm"></i>
            <span className='block absolute bottom-0 opacity-0 group-hover:opacity-100 duration-300 left-0 w-full h-[1px] bg-Custom-Orange'></span>
        </button>
      </div>
    </div>
  )
}

export default NewsCard