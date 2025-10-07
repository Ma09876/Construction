import React from 'react'
import Image from '../assets/Images/Person1.webp'

const TeamCard = (props) => {
  return (
    <div className='block relative h-auto sm:h-[420px] lg:h-134 w-full sm:w-[340px] lg:w-98 group overflow-hidden'>
      <div className='w-full box-border block relative overflow-hidden h-[280px] sm:h-[320px] lg:h-102'>
        <img src={props.data.picture} alt="Profile Picture" className='block relative w-full h-full object-cover group-hover:scale-105 object-top duration-300' />
      </div>

      <div className='flex flex-row justify-start mt-2 items-end gap-2'>
        <span className='block relative h-[2px] w-6 sm:w-8 bg-Custom-Orange'></span>
        <p className='block relative text-sm sm:text-md text-Custom-Orange font-Teko-Sans top-3 font-medium'>UX Designer</p>
      </div>

      <h1 className='block font-Teko-Sans font-bold text-2xl sm:text-3xl mt-3 sm:mt-5 text-black'>Ethan Welch</h1>
    </div>
  )
}

export default TeamCard