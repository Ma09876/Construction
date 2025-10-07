import React from 'react'
import NewsCard from './NewsCard'
import Image1 from '../assets/Images/News1.webp'
import Image2 from '../assets/Images/News2.webp'

const OurBlogs = () => {
    const data = [
        {
            thumbnail: Image1
        },
        {
            thumbnail: Image2
        }
    ]
    return (
        <div className='block relative w-full box-border bg-white min-h-screen px-4 sm:px-6 md:px-8 lg:px-10 pt-20 sm:pt-24 md:pt-28 lg:pt-34 pb-10 sm:pb-15 md:pb-20 overflow-hidden'>
            <h1 className='block relative text-4xl sm:text-5xl md:text-6xl lg:text-[80px] text-Navbar-Blue font-Teko-Sans tracking-tight font-bold'>LATTEST NEWS</h1>

            <div className='flex flex-wrap justify-center lg:justify-between items-start w-full mt-8 sm:mt-10 md:mt-12 lg:mt-14 gap-8 lg:gap-0'>
                {
                    data.map((data, ind)=>{
                        return <NewsCard data={data} key={ind}/>
                    })
                }
            </div>
        </div>
    )
}

export default OurBlogs