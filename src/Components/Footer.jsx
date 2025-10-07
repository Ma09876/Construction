import React, { useEffect, useState } from 'react'
import Logo from '../assets/Images/logo.png.webp'
import Map from '../assets/Images/Map.webp'

const Footer = () => {

    const [lines, setLines] = useState(100)

    useEffect(() => {
        function calcLines(screenWidth, lineWidth = 2, gap = 5, angleDeg = 40) {
            const spacing = lineWidth + gap; // total spacing
            const angle = (angleDeg * Math.PI) / 180; // convert to radians
            const spacingX = spacing / Math.cos(angle); // horizontal projection
            const calculatedLine = Math.ceil(window.innerWidth / spacingX)
            console.log(calculatedLine)
            return setLines(calculatedLine)
        }

        calcLines()

        window.addEventListener('resize', calcLines)
        return () => window.removeEventListener("resize", calcLines);
    }, []);




    return (
        <div className='block relative w-full pb-36 bg-[#070b11] overflow-hidden'>

            <div className='flex linediv items-center gap-[9px] justify-center flex-row w-full h-18 bg-transparent overflow-hidden'>
                {
                    Array.from({ length: lines }).map((_, index) => (
                        <span key={index} className='block relative h-[140%] w-[2px] bg-white/20 rotate-[40deg]'></span>
                    ))
                }
            </div>
            <div className='flex flex-col md:flex-row px-4 sm:px-6 lg:px-10 relative justify-between items-start w-full box-border gap-8 md:gap-15 mt-20 md:mt-40'>
                {/* Column 1 */}
                <div className='block relative w-full md:flex-1'>
                    <img src={Logo} alt="Company Logo" className='block relative h-8 md:h-10' />
                    <p className='block relative text-base md:text-lg mt-6 md:mt-10 text-white/60 font-Barlow-Sans'>Lorem ipsum dolor sit amet, consectetur adipisicing elit sed do eiusmod tempor incididunt ut labore.</p>
                </div>


                {/* Column 2 */}
                <div className='block relative w-full md:w-auto mt-8 md:mt-0'>
                    <h1 className='block relative text-3xl md:text-4xl font-medium font-Teko-Sans text-white'>Quick Links</h1>
                    <div className='block relative box-border space-y-3 md:space-y-4 mt-4 md:mt-5'>
                        <p className='block relative text-white/40 font-Barlow-Sans text-base md:text-lg hover:pl-5 w-full text-left hover:text-Custom-Orange cursor-pointer duration-300'>About</p>
                        <p className='block relative text-white/40 font-Barlow-Sans text-base md:text-lg hover:pl-5 w-full text-left hover:text-Custom-Orange cursor-pointer duration-300'>Services</p>
                        <p className='block relative text-white/40 font-Barlow-Sans text-base md:text-lg hover:pl-5 w-full text-left hover:text-Custom-Orange cursor-pointer duration-300'>Projects</p>
                        <p className='block relative text-white/40 font-Barlow-Sans text-base md:text-lg hover:pl-5 w-full text-left hover:text-Custom-Orange cursor-pointer duration-300'>Contact Us</p>
                    </div>
                </div>

                {/* Column 3 */}
                <div className='block relative w-full md:w-auto mt-8 md:mt-0'>
                    <h1 className='block relative text-3xl md:text-4xl font-medium font-Teko-Sans text-white'>Contact</h1>
                    <div className='block relative box-border space-y-3 md:space-y-4 mt-4 md:mt-5'>
                        <p className='block relative text-white/70 w-full md:w-70 font-Barlow-Sans text-base md:text-lg'>198 West 21th Street, Suite 721 New York,NY 10010</p>
                        <p className='block relative text-white/40 font-Barlow-Sans text-base md:text-lg hover:pl-5 w-full text-left hover:text-Custom-Orange cursor-pointer duration-300'>Phone: +95 (0) 123 456 789</p>
                        <p className='block relative text-white/40 font-Barlow-Sans text-base md:text-lg hover:pl-5 w-full text-left hover:text-Custom-Orange cursor-pointer duration-300'>Cell: +95 (0) 123 456 789</p>
                    </div>
                </div>


                <div className='block relative w-full md:w-auto mt-8 md:mt-0'>
                    <div className='block relative w-full md:w-70 h-12'>
                        <input type="text" placeholder='Email Address' className='block relative w-full bg-[#1e293a] pr-24 md:pr-30 outline-none text-white text-base md:text-lg px-4 md:px-6 h-full placeholder:text-white/40 py-2' />
                        <button className='bg-[#0a0f17] block absolute top-0 right-0 px-3 md:px-5 h-full font-Barlow-Sans tracking-tight text-white cursor-pointer text-sm md:text-base'>SIGN UP</button>
                    </div>

                    <img src={Map} alt="Map Graphic" className='block relative w-full md:w-70 mt-8 md:mt-10' />
                </div>

            </div>

            <p className='block px-4 sm:px-6 lg:px-10 relative font-Barlow-Sans text-base md:text-lg text-white/40 mt-12 md:mt-18 text-center md:text-left'>Copyright ©2025 All rights reserved | This template is made with <i className="ri-heart-fill text-Custom-Orange"></i> by <b className='font-normal text-Custom-Orange'>Colorlib</b></p>

        </div>
    )
}

export default Footer