import React, { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import Image from '../assets/Images/Whoweareimg.webp'

const WhoWeAre = () => {
    const buttonRef2 = useRef()
    const timeline2 = gsap.timeline({ paused: true })
   
    useGSAP(() => {
        timeline2.fromTo(buttonRef2.current, {
            xPercent: -100
        }, {
            xPercent: 0,
            duration: 1.5,
            ease: "bounce.out"
        })
    })

    const runAnimation = () => {   
        timeline2.play()
    }

    const reverseAnim = () => {
        timeline2.reverse()
    }
    
    return (
        <div className='flex flex-col lg:flex-row justify-center items-center relative w-screen min-h-screen bg-white box-border px-4 sm:px-6 md:px-8 lg:px-10 pt-20 sm:pt-25 lg:pt-35 pb-10 lg:pb-20'>
            
            {/* Left Side */}
            <div className='block relative min-h-full box-border flex-1 w-full lg:w-auto'>
                <h1 className='block relative text-5xl sm:text-7xl md:text-8xl lg:text-[110px] text-Navbar-Blue font-Teko-Sans tracking-tight font-bold'>WHO WE ARE</h1>
                <p className='block relative text-base sm:text-lg font-Poppins text-Navbar-Blue font-semibold tracking-tight w-full sm:w-[90%] lg:w-[78%] mt-6 sm:mt-8 lg:mt-12'>Mollit anim laborum duis au dolor in voluptcate velit ess cillum dolore eu lore dsu quality mollit anim laborumuis au dolor in voluptate velit cillu.</p>
                <p className='block relative text-sm sm:text-md font-Poppins text-Navbar-Blue font-light tracking-tight w-full sm:w-[90%] lg:w-[78%] mt-6 sm:mt-8 lg:mt-12'>Mollit anim laborum.Dvcuis aute iruxvfg dhjkolohr in re voluptate velit esscillumlore eu quife nrulla parihatur. Excghcepteur sfwsignjnt occa cupidatat non aute iruxvfg dhjinulpadeserunt mollitemnth incididbnt ut;o5tu layjobore mofllit anim.</p>

                <button 
                    onMouseEnter={runAnimation} 
                    onMouseLeave={reverseAnim} 
                    className='flex mt-8 sm:mt-10 lg:mt-14 cursor-pointer justify-center items-center relative overflow-hidden h-12 sm:h-14 lg:h-16 bg-Custom-Orange w-36 sm:w-40 lg:w-45 rounded-md lg:mx-0'
                >
                    
                    <div ref={buttonRef2} className='block absolute h-full w-full bg-[#da5411]'></div>
                    <p className='block relative font-Barlow-Sans text-sm font-bold text-white'>READ MORE</p>
                
                </button>
            </div>

            {/* Right Side */}
            <div className='block relative min-h-full box-border flex-1 mt-10 lg:-right-10 w-full lg:w-auto'>
                <img 
                    src={Image} 
                    alt="Background Image" 
                    className='block relative h-[300px] sm:h-[400px] md:h-[500px] lg:h-full bg-Navbar-Blue w-full object-cover object-center' 
                />
                <div className='flex justify-center items-center flex-col absolute bottom-0 left-0 h-40 sm:h-48 lg:h-60 w-36 sm:w-44 lg:w-50 bg-Custom-Blue'>
                    <h1 className='font-Barlow-Sans text-5xl sm:text-6xl lg:text-7xl text-white font-bold'>1994</h1>
                    <p className='block relative font-Barlow-Sans text-white text-[12px] sm:text-[13px] lg:text-[14px] mt-1 tracking-[6px] sm:tracking-[8px] lg:tracking-[10px]'>SINCE</p>
                </div>
            </div>
        </div>
    )
}

export default WhoWeAre