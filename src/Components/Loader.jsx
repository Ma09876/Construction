import React, { useEffect, useState } from 'react'
import animationData from '../assets/loading.json'
import Lottie from 'lottie-react'
import logo from '../assets/Images/loder-logo.png.webp'
import { useLocation } from 'react-router'

const Loader = () => {
    const { pathname } = useLocation();

    const [show, setShow] = useState(false)

    useEffect(()=>{
        setShow(true)

        setTimeout(() => { setShow(false) }, 2000)
    }, [pathname])

    return (
        <div className={`${show ? 'flex' : 'hidden'} justify-center items-center fixed top-0 left-0 z-[500] h-screen w-screen bg-white overflow-hidden`}>
            <div className='flex justify-center items-center relative overflow-hidden rounded-full h-30 w-30'>
                <Lottie
                    animationData={animationData}
                    loop={true}          // or false if you want it to play once
                    autoplay={true}      // optional (default true)
                    className='loaderlottie block relative'
                />
                <img src={logo} alt="Logo" className='block absolute h-12 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2' />
            </div>
        </div>
    )
}

export default Loader
