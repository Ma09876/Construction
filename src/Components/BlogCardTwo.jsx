import React from 'react'

const BlogCardTwo = (props) => {
    const data = props.data
    return (
        <div className='block relative box-border w-full max-w-[840px] mx-auto bg-white pb-6 sm:pb-10 shadow-lg shadow-black/8'>
            <div className='block relative box-border w-full'>
                <img src={data.thumbnail} alt="Blog Thumbnail" className='w-full object-cover' />

                <div className='flex justify-center items-center absolute -bottom-5 sm:-bottom-6 left-4 sm:left-10 h-12 w-12 sm:h-16 sm:w-16 md:h-20 md:w-20 rounded-md bg-Custom-Orange'>
                    <div className='block relative box-border'>
                        <h1 className='block relative text-lg sm:text-2xl md:text-3xl text-center font-Barlow-Sans text-white font-medium'>15</h1>
                        <h2 className='block relative text-xs sm:text-base md:text-lg text-center font-Barlow-Sans text-white font-light'>Jan</h2>
                    </div>
                </div>
            </div>

            <div className='block relative w-full px-4 sm:px-10 pt-8 sm:pt-10 overflow-hidden'>
                <h1 className='block relative text-base sm:text-xl md:text-[27px] w-full sm:w-[95%] md:w-[90%] leading-tight mt-3 sm:mt-5 md:mt-6 font-semibold text-black/80 hover:text-Custom-Orange duration-300 cursor-pointer font-Barlow-Sans'>{data.heading}</h1>
                <p className='block relative text-black/70 text-xs sm:text-sm md:text-[17px] mt-3 sm:mt-4 font-Roboto font-normal'>{data.sAbout}</p>

                <div className='flex flex-row box-border items-center gap-2 sm:gap-4 mt-6 sm:mt-8'>
                    <div className='flex group flex-row justify-start items-center gap-1 sm:gap-2 box-border'>
                        <i className="ri-user-3-fill group-hover:text-Custom-Orange cursor-pointer duration-300 text-lg sm:text-xl text-black/35"></i>
                        <p className='block relative text-black/35 group-hover:text-Custom-Orange cursor-pointer duration-300 text-xs sm:text-sm md:text-[14.5px] font-Roboto font-normal'>Travel, Lifestyle</p>
                    </div>
                    
                    <span className='block relative h-4 w-[1px] bg-black'></span>

                    <div className='flex group flex-row justify-start items-center gap-1 sm:gap-2 box-border'>
                        <i className="ri-question-answer-fill group-hover:text-Custom-Orange cursor-pointer duration-300 text-lg sm:text-xl text-black/35"></i>
                        <p className='block relative text-black/35 group-hover:text-Custom-Orange cursor-pointer duration-300 text-xs sm:text-sm md:text-[14.5px] font-Roboto font-normal'>03 Comments</p>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default BlogCardTwo