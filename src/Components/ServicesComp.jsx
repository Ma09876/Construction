import React from 'react'
import ServiceCard from './ServiceCard'
import Image1 from '../assets/Images/Service1.webp'
import Image2 from '../assets/Images/Service2.webp'
import Image3 from '../assets/Images/Service3.webp'

const ServicesComp = () => {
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
        }
    ]

  return (
    <div className='block relative 
    w-screen bg-white box-border 
    p-4 sm:px-6 md:px-8 lg:px-10 pt-20
     md:pt-30 lg:pt-45 pb-10 md:pb-15 lg:pb-20'>
      <h1 className='block relative text-[40px] sm:text-[50px] md:text-[60px] lg:text-[80px] text-Navbar-Blue font-Teko-Sans tracking-tight font-bold'>OUR SERVICES</h1>
    
        <div className='flex flex-wrap justify-center sm:justify-between gap-8 md:gap-6 lg:gap-5 w-full box-border'>
            {
                data.map((data, ind)=>{
                    return <ServiceCard data={data} key={ind}></ServiceCard>
                })
            }
        </div>
    </div>
  )
}

export default ServicesComp