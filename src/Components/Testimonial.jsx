import React from 'react'
import TestimonialSwiper from './TestimonialSwiper'

const Testimonial = () => {
    return (
        <div className='block relative w-screen min-h-screen bg-Custom-Blue-Two box-border px-4 sm:px-6 md:px-8 lg:px-10 pt-24 sm:pt-32 md:pt-38 pb-12 sm:pb-16 md:pb-20'>
            <h1 className='block absolute feedback-outline top-4 sm:top-5 md:top-7 left-4 sm:left-8 md:left-12 text-[80px] sm:text-[120px] md:text-[154px] font-Barlow-Sans tracking-tight text-transparent font-bold'>FEEDBACK</h1>
            <h1 className='block relative font-Teko-Sans text-white text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold'>TESTIMONIAL</h1>

            <div className='px-4 sm:px-12 md:px-20 lg:px-26 mt-8 sm:mt-10 md:mt-14 block relative box-border'>
                <TestimonialSwiper />
            </div>
        </div>
    )
}

export default Testimonial