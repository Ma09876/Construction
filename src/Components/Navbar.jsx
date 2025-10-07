import React, { useEffect, useRef, useState } from 'react'
import Logo from '../assets/Images/logo.png.webp'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { Link } from 'react-router'

const Navbar = () => {
  const buttonRef = useRef()
  const buttonRef2 = useRef()
  const timeline = useRef()
  const timeline2 = useRef()
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  
  useEffect(()=>{
    const scrollHanlder = () => {
      setIsScrolled(window.scrollY > 250)
    }
    window.addEventListener("scroll", scrollHanlder)
    return ()=> window.removeEventListener("scroll", scrollHanlder)
  }, [])

  useEffect(() => {
    timeline.current = gsap.timeline({paused: true})
    timeline.current.fromTo(buttonRef.current, {
      xPercent: -100
    }, {
      xPercent: 0,
      duration: 1.5,
      ease: "bounce.out"
    })

    timeline2.current = gsap.timeline({paused: true})
    timeline2.current.fromTo(buttonRef2.current, {
      xPercent: -100
    }, {
      xPercent: 0,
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
    <>
      <div className='block absolute top-0 left-0 z-[100] w-full box-border bg-Navbar-Blue/85'>
        {/* Top Part of Navbar */}
        <div className='hidden lg:flex flex-col lg:flex-row px-4 lg:px-26 justify-between py-4'>
          {/* Left Side */}
          <div className='flex flex-col lg:flex-row gap-4 lg:gap-12 justify-between box-border'>
            <p className='text-center lg:text-left text-[14px] font-Barlow-Sans text-white'>+(123) 1234-567-8901</p>
            <p className='text-center lg:text-left text-[14px] font-Barlow-Sans text-white'>info@domain.com</p>
            <p className='text-center lg:text-left text-[14px] font-Barlow-Sans text-white'>Mon - Sat 8:00 - 17:30, Sunday - CLOSED</p>
          </div>

          {/* Right Side */}
          <div className='flex flex-row justify-center lg:justify-between box-border text-white gap-6 text-md mt-4 lg:mt-0'>
            <i className="ri-twitter-fill"></i>
            <i className="ri-facebook-fill"></i>
            <i className="ri-linkedin-fill"></i>
            <i className="ri-google-fill"></i>
          </div>
        </div>

        {/* Line */}
        <span className='hidden lg:block relative w-full h-[1px] bg-white/18'></span>

        {/* Bottom Part */}
        <div className='flex flex-row items-center h-20 lg:h-24 relative justify-between px-4 lg:px-26'>
          <img src={Logo} alt="Logo Image" className='h-10 lg:h-14' />

          {/* Mobile Menu Button */}
          <button 
            className='lg:hidden text-white text-2xl'
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            <i className={`ri-${isMobileMenuOpen ? 'close' : 'menu'}-line`}></i>
          </button>

          {/* Desktop Menu */}
          <div className={`${isMobileMenuOpen ? 'flex' : 'hidden'} lg:flex flex-col  lg:flex-row absolute lg:relative top-full lg:top-auto left-0 lg:left-auto w-full lg:w-auto bg-Navbar-Blue lg:bg-transparent lg:h-full justify-between items-start lg:items-center gap-4 lg:gap-13 py-4 lg:py-0 px-4 lg:px-0`}>
            <Link to='/' className='text-md font-Barlow-Sans font-medium text-white hover:text-Custom-Orange duration-300 cursor-pointer'>Home</Link>
            <Link to='/about' className='text-md font-Barlow-Sans font-medium text-white hover:text-Custom-Orange duration-300 cursor-pointer'>About</Link>
            <Link to='/projects' className='text-md font-Barlow-Sans font-medium text-white hover:text-Custom-Orange duration-300 cursor-pointer'>Projects</Link>
            <Link to='/services' className='text-md font-Barlow-Sans font-medium text-white hover:text-Custom-Orange duration-300 cursor-pointer'>Services</Link>

            <div className='group relative w-full lg:h-full lg:w-auto'>
              <Link to='/blogs' className='block text-sm lg:top-1/2 lg:-translate-y-1/2 relative font-Barlow-Sans font-medium text-white group-hover:text-Custom-Orange duration-300 cursor-pointer'>Blog</Link>
              <div className='duration-300  pointer-events-none group-hover:pointer-events-auto top-[90%] opacity-0 group-hover:opacity-100 group-hover:top-full absolute left-0 lg:-left-[55%] w-full lg:w-40 bg-white pb-4 z-20'>
                <span className='block relative w-full h-1 bg-Custom-Orange'></span>
                <Link to='/blogs' className='block w-full text-left text-sm font-Barlow-Sans font-medium text-black py-2 px-4 mt-4 hover:text-Custom-Orange duration-300'>Blog</Link>
                <Link to='/detailed-blog' className='block w-full text-left text-sm font-Barlow-Sans font-medium text-black py-2 px-4 hover:text-Custom-Orange duration-300'>Blog Details</Link>
              </div>
            </div>

            <div className='group relative w-full lg:h-full lg:w-auto'>
              <p className='relative lg:top-1/2 lg:-translate-y-1/2 text-sm font-Barlow-Sans font-medium text-white group-hover:text-Custom-Orange duration-300 cursor-pointer'>Pages</p>
              <div className=' absolute duration-300  pointer-events-none group-hover:pointer-events-auto top-[90%] opacity-0 group-hover:opacity-100 group-hover:top-full left-0 lg:-left-[55%] w-full lg:w-40 bg-white pb-4 z-20'>
                <span className='block relative w-full h-1 bg-Custom-Orange'></span>
                <Link to='/elements' className='block w-full text-left text-sm font-Barlow-Sans font-medium text-black py-2 px-4 mt-4 hover:text-Custom-Orange duration-300'>Elements</Link>
                <Link to='/project-details' className='block w-full text-left text-sm font-Barlow-Sans font-medium text-black py-2 px-4 hover:text-Custom-Orange duration-300'>Project Details</Link>
                <Link to='/services-details' className='block w-full text-left text-sm font-Barlow-Sans font-medium text-black py-2 px-4 hover:text-Custom-Orange duration-300'>Service Details</Link>
              </div>
            </div>
            <Link to='/contact' className='text-sm font-Barlow-Sans font-medium text-white hover:text-Custom-Orange duration-300 cursor-pointer'>Contact</Link>
          </div>

          <Link to='/contact' 
            onMouseEnter={runAnimation} 
            onMouseLeave={reverseAnim} 
            className='hidden lg:flex cursor-pointer justify-center items-center relative overflow-hidden h-13 bg-Custom-Orange w-38 rounded-md'
          >
            <div ref={buttonRef} className='block absolute h-full w-full bg-[#da5411]'></div>
            <p className='block relative font-Barlow-Sans text-md font-medium text-white'>CONTACT NOW</p>
          </Link>
        </div>
      </div>

      {/* Secondary Navbar */}
      <div className={`hidden lg:flex flex-row w-screen bg-Navbar-Blue items-center h-20 fixed ${isScrolled? 'top-0' : '-top-[100%]'} duration-800 left-0 z-[100] justify-between px-4 lg:px-24`}>
        <img src={Logo} alt="Logo Image" className='h-10 lg:h-13' />

        <div className='flex flex-row justify-between items-center relative gap-8 lg:gap-14 h-full'>
          <Link to='/' className='text-sm font-Barlow-Sans font-medium text-white hover:text-Custom-Orange duration-300 cursor-pointer'>Home</Link>
          <Link to='/about' className='text-sm font-Barlow-Sans font-medium text-white hover:text-Custom-Orange duration-300 cursor-pointer'>About</Link>
          <Link to='/projects' className='text-sm font-Barlow-Sans font-medium text-white hover:text-Custom-Orange duration-300 cursor-pointer'>Projects</Link>
          <Link to='/services' className='text-sm font-Barlow-Sans font-medium text-white hover:text-Custom-Orange duration-300 cursor-pointer'>Services</Link>

          <div className='group relative h-full'>
            <Link to='/blogs' className='block text-sm top-1/2 -translate-y-1/2 relative font-Barlow-Sans font-medium text-white group-hover:text-Custom-Orange duration-300 cursor-pointer'>Blog</Link>
            <div className=' absolute duration-300  pointer-events-none group-hover:pointer-events-auto top-[90%] opacity-0 group-hover:opacity-100 group-hover:top-full -left-[55%] w-40 bg-white pb-4 z-20'>
              <span className='block relative w-full h-1 bg-Custom-Orange'></span>
              <Link to='/blogs' className='block w-full text-left text-sm font-Barlow-Sans font-medium text-black py-2 px-4 mt-4 hover:text-Custom-Orange duration-300'>Blog</Link>
              <Link to='/detailed-blog' className='block w-full text-left text-sm font-Barlow-Sans font-medium text-black py-2 px-4 hover:text-Custom-Orange duration-300'>Blog Details</Link>
            </div>
          </div>

          <div className='group relative h-full'>
            <p className='text-sm relative top-1/2 -translate-y-1/2 font-Barlow-Sans font-medium text-white group-hover:text-Custom-Orange duration-300 cursor-pointer'>Pages</p>
            <div className='duration-300 pointer-events-none group-hover:pointer-events-auto top-[90%] opacity-0 group-hover:opacity-100 group-hover:top-full absolute -left-[55%] w-40 bg-white pb-4 z-20'>
              <span className='block relative w-full h-1 bg-Custom-Orange'></span>
              <Link to='/elements' className='block w-full text-left text-sm font-Barlow-Sans font-medium text-black py-2 px-4 mt-4 hover:text-Custom-Orange duration-300'>Elements</Link>
              <Link to='/project-details' className='block w-full text-left text-sm font-Barlow-Sans font-medium text-black py-2 px-4 hover:text-Custom-Orange duration-300'>Project Details</Link>
              <Link to='/services-details' className='block w-full text-left text-sm font-Barlow-Sans font-medium text-black py-2 px-4 hover:text-Custom-Orange duration-300'>Service Details</Link>
            </div>
          </div>
          <Link to='/contact' className='text-sm font-Barlow-Sans font-medium text-white hover:text-Custom-Orange duration-300 cursor-pointer'>Contact</Link>
        </div>

        <Link 
        to='/contact'
          onMouseEnter={runAnimation} 
          onMouseLeave={reverseAnim} 
          className='flex cursor-pointer justify-center items-center relative overflow-hidden h-13 bg-Custom-Orange w-36 rounded-md'
        >
          <div ref={buttonRef2} className='block absolute h-full w-full bg-[#da5411]'></div>
          <p className='block relative font-Barlow-Sans text-md font-medium text-white'>CONTACT NOW</p>
        </Link>
      </div>
    </>
  )
}

export default Navbar