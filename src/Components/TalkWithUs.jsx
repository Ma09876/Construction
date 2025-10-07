import React, { useEffect, useRef } from 'react'
import Image from '../assets/Images/TalkWithUs.webp'
import gsap from 'gsap'

const TalkWithUs = () => {

    const buttonRef = useRef()
  
    const timeline = useRef()

    useEffect(() => {
        timeline.current = gsap.timeline({ paused: true })
        timeline.current.fromTo(buttonRef.current, {
            yPercent: -100
        }, {
            yPercent: 0,
            duration: 1.5,
            ease: "bounce.out"
        })
    })

    const runAnimation = () => {
        timeline.current.play()
        timeline2.current.play()
    }

    const reverseAnim = () => {
        timeline.current.reverse()
        timeline2.current.reverse()
    }

    return (
        <div className='block relative box-border w-full overflow-hidden'>

            <div className='block relative h-[400px] sm:h-[500px] md:h-[600px] lg:h-190 w-full box-border bg-Custom-Orange px-4 sm:px-6 md:px-8 lg:px-30 py-8 sm:py-12 md:py-16 lg:py-38 pt-20 sm:pt-32 md:pt-40 lg:pt-52'>
                <img src={Image} className='block absolute top-0 left-0 w-full h-full object-cover' alt="Background" />

                <h1 className='block absolute feedback-outline top-6 sm:top-10 md:top-16 lg:top-31 left-4 sm:left-8 md:left-16 lg:left-32 text-5xl sm:text-7xl md:text-9xl lg:text-[154px] font-Barlow-Sans tracking-tight text-transparent font-bold'>LET'S CHAT</h1>
                <h1 className='block relative font-Teko-Sans text-white text-3xl sm:text-4xl md:text-6xl lg:text-7xl font-bold'>LETS TALK WITH US</h1>

                <p className='block relative text-base sm:text-lg text-white/90 font-Barlow-Sans w-full sm:w-[85%] md:w-[80%] lg:w-[75%] mt-4 sm:mt-6 lg:mt-8'>
                    Mollit anim laborum.Dvcuis aute iruxvfg dhjkolohr in re voluptate velit esscillumlore eu quife nrulla parihatur. Excghcepteur sfwsignjnt occa cupidatat non aute iruxvfg dhjinulpadeserunt mollitemnth incididbnt ut;o5tu layjobore mofllit anim.
                </p>

                <button onMouseEnter={runAnimation} onMouseLeave={reverseAnim} className='flex mt-6 sm:mt-8 lg:mt-10 cursor-pointer overflow-hidden group justify-center items-center relative h-10 sm:h-11 md:h-12 lg:h-13 w-28 sm:w-32 lg:w-36 bg-white'>
                    <span ref={buttonRef} className='block absolute top-0 left-0 h-full w-full bg-Custom-Orange'></span>
                    <p className='block relative text-sm sm:text-md group-hover:text-white duration-600'>READ MORE</p>
                </button>
            </div>

            <div className='flex relative flex-col sm:flex-row justify-between px-4 sm:px-6 md:px-8 lg:px-30 py-6 sm:py-10 md:py-14 lg:py-18 box-border w-[95%] sm:w-[92%] lg:w-[90%] -translate-y-10 sm:-translate-y-20 md:-translate-y-28 lg:-translate-y-35 bg-Custom-Orange mx-auto gap-6 sm:gap-0'>
                <div className='flex flex-row justify-between items-end box-border gap-2 sm:gap-3 lg:gap-4'>
                    <h1 className='block relative font-Barlow-Sans text-white text-4xl sm:text-5xl lg:text-6xl font-bold'>34</h1>
                    <div className='block relative box-border'>
                        <h3 className='block relative font-Barlow-Sans text-white font-light text-base sm:text-lg'>MACHINERY</h3>
                        <h2 className='block relative font-Poppins text-2xl sm:text-3xl lg:text-4xl mt-1 text-white font-medium'>Tools</h2>
                    </div>
                </div>

                <div className='flex flex-row justify-between items-end box-border gap-2 sm:gap-3 lg:gap-4'>
                    <h1 className='block relative font-Barlow-Sans text-white text-4xl sm:text-5xl lg:text-6xl font-bold'>76</h1>
                    <div className='block relative box-border'>
                        <h3 className='block relative font-Barlow-Sans text-white font-light text-base sm:text-lg'>MACHINERY</h3>
                        <h2 className='block relative font-Poppins text-2xl sm:text-3xl lg:text-4xl mt-1 text-white font-medium'>Tools</h2>
                    </div>
                </div>

                <div className='flex flex-row justify-between items-end box-border gap-2 sm:gap-3 lg:gap-4'>
                    <h1 className='block relative font-Barlow-Sans text-white text-4xl sm:text-5xl lg:text-6xl font-bold'>08</h1>
                    <div className='block relative box-border'>
                        <h3 className='block relative font-Barlow-Sans text-white font-light text-base sm:text-lg'>MACHINERY</h3>
                        <h2 className='block relative font-Poppins text-2xl sm:text-3xl lg:text-4xl mt-1 text-white font-medium'>Tools</h2>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default TalkWithUs