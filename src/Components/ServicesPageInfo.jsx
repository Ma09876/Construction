import React from 'react'
import ServiceCard from './ServiceCard'
import Image1 from '../assets/Images/Service1.webp'
import Image2 from '../assets/Images/Service2.webp'
import Image3 from '../assets/Images/Service3.webp'
import Image4 from '../assets/Images/Service4.webp'
import Image5 from '../assets/Images/Service5.webp'
import Image6 from '../assets/Images/Service6.webp'

const ServicesPageInfo = () => {
    const data = [
        {
            thumbnail: Image1,
            heading: 'Engineering techniques & implementation',
            slug: 'Engineering-techniques-and-implementation'
        },
        {
            thumbnail: Image2,
            heading: 'Engineering techniques & implementation',
            slug: 'Engineering-techniques-and-implementation'
        },
        {
            thumbnail: Image3,
            heading: 'Engineering techniques & implementation',
            slug: 'Engineering-techniques-and-implementation'
        },
        {
            thumbnail: Image4,
            heading: 'Engineering techniques & implementation',
            slug: 'Engineering-techniques-and-implementation'
        },
        {
            thumbnail: Image5,
            heading: 'Engineering techniques & implementation',
            slug: 'Engineering-techniques-and-implementation'
        },
        {
            thumbnail: Image6,
            heading: 'Engineering techniques & implementation',
            slug: 'Engineering-techniques-and-implementation'
        }
    ]

  return (
    <div className='block relative w-screen bg-white box-border px-4 sm:px-6 md:px-8 lg:px-10 pt-20 md:pt-30 lg:pt-45 pb-10 md:pb-15 lg:pb-20'>
      <h1 className='block relative text-[40px] sm:text-[50px] md:text-[60px] lg:text-[80px] text-Navbar-Blue font-Teko-Sans tracking-tight font-bold'>OUR SERVICES</h1>
    
        <div className='flex flex-wrap justify-center sm:justify-between gap-8 md:gap-6 gap-y-8 md:gap-y-10 lg:gap-5 lg:gap-y-20 w-full box-border'>
            {
                data.map((data, ind)=>{
                    return <ServiceCard data={data} key={ind}></ServiceCard>
                })
            }
        </div>
    </div>
  )
}

export default ServicesPageInfo