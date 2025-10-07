import React, { forwardRef } from 'react'
import Image from '../assets/Images/Proj1.webp'

const ProjectCard = forwardRef(({data}, ref) => {
  
    return (
        <div ref={ref} className='block cursor-pointer group relative h-[300px] sm:h-[350px] md:h-[400px] lg:h-110 w-full sm:w-[45%] md:w-[30%] lg:w-98 bg-white hover:bg-Custom-Blue duration-300'>
            <img src={data.thumbnail} alt="Thumbnail" className='block relative w-full h-[70%] object-cover' />

            <div className='block w-full flex-1 relative overflow-visible'>
                <div className='flex justify-center items-center text-white text-xl absolute top-0 -translate-y-1/2 right-4 sm:right-6 md:right-8 lg:right-10 h-8 w-8 sm:h-9 sm:w-9 md:h-10 md:w-10 opacity-0 group-hover:opacity-100 duration-300 bg-Custom-Orange z-40'>
                     <i className="ri-add-line"></i>
                </div>
                <h1 className='block group-hover:text-white relative text-lg sm:text-xl md:text-2xl lg:text-[24px] w-[80%] sm:w-[75%] md:w-[70%] leading-tight duration-300 cursor-pointer tracking-tight font-Poppins font-semibold top-4 sm:top-5 md:top-6 text-black ml-4 sm:ml-5 md:ml-6'>Floride Chemicals Factory</h1>
            </div>
        </div>
    )
})

export default ProjectCard