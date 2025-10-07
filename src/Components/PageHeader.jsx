import React from 'react'
import image from '../assets/Images/HeaderImage.webp'

const PageHeader = (props) => {
    const PageName = props.PageName
    const PagePath = props.PagePath
    return (
        <div className='flex justify-start items-center relative px-10 w-full h-screen
            '>
            <img
                src={image}
                alt="Background Image"
                className='block absolute bottom-0 left-0 h-[100%] w-full object-cover object-center'
                style={{ zIndex: 0 }}
            />
            <div className='block absolute h-full w-full top-0 left-0 bg-gradient-to-r from-Navbar-Blue/90 to-Navbar-Blue/10' style={{ zIndex: 1 }}></div>

            <div className='block relative w-full box-border top-10 z-10
                sm:top-6 xs:top-4'>
                <h1 className='block relative text-7xl max-w-[80%] font-Barlow-Sans font-extrabold leading-none tracking-tight text-white
                    lg:text-6xl md:text-5xl sm:text-4xl xs:text-3xl xs:max-w-full'>
                    {PageName}
                </h1>
                {
                    (PagePath ? <div className='flex flex-row box-border w-full justify-start items-end gap-4 mt-4
                        sm:gap-2 sm:mt-2 xs:gap-1 xs:mt-1'>
                        <span className='block relative h-[1px] w-19 bg-Custom-Orange xs:w-10'></span>
                        <h3 className='block relative font-Barlow-Sans font-light text-Custom-Orange top-2 tracking-tight text-xl
                            sm:text-lg xs:text-base xs:top-1'>
                            {PagePath}
                        </h3>
                    </div> : null)
                }
            </div>
        </div>
    )
}

export default PageHeader