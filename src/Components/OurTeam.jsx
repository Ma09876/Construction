import React from 'react'
import TeamCard from './TeamCard'
import Image1 from '../assets/Images/Person1.webp'
import Image2 from '../assets/Images/Person2.webp'
import Image3 from '../assets/Images/Person3.webp'

const OurTeam = () => {
    const data = [
        {
            picture: Image1
        },
        {
            picture: Image2
        },
        {
            picture: Image3
        }
    ]
    return (
        <div className='block relative w-full box-border min-h-screen bg-white px-4 sm:px-6 md:px-8 lg:px-10 pt-10 sm:pt-16 lg:pt-20 pb-10 sm:pb-16 lg:pb-20'>
            <h1 className='block relative text-4xl sm:text-5xl md:text-6xl lg:text-[80px] text-Navbar-Blue font-Teko-Sans tracking-tight font-bold'>OUR TEAM</h1>
            <div className='flex flex-wrap w-full box-border gap-4 sm:gap-5 justify-center lg:justify-between mt-6 sm:mt-8 lg:mt-10'>
                {
                    data.map((data, ind)=>{
                        return <TeamCard data={data} key={ind}></TeamCard>
                    })
                }
            </div>
        </div>
    )
}

export default OurTeam