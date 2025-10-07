import React, { useRef, useState } from 'react';
// Import Swiper React components
import { Swiper, SwiperSlide } from 'swiper/react';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/navigation';

// import required modules
import { Navigation } from 'swiper/modules';

export default function TestimonialSwiper() {
    return (
        <>
            <Swiper navigation={{
                nextEl: '.custom-Next',
                prevEl: '.custom-Prev'
            }} speed={2000} loop={true} modules={[Navigation]} className="mySwiper block relative w-full h-[400px] sm:h-[350px] md:h-80">
                <SwiperSlide className='block relative w-full h-full'>
                    <svg
                        xmlns="http://www.w3.org/2000/svg"
                        xmlnsXlink="http://www.w3.org/1999/xlink"
                        width="86px"
                        height="63px"
                        className="w-16 sm:w-20 md:w-[86px]"
                    >
                        <path
                            fillRule="evenodd"
                            strokeWidth="1px"
                            stroke="rgb(255, 95, 19)"
                            fillOpacity="0"
                            fill="rgb(0, 0, 0)"
                            d="M82.623,59.861 L48.661,59.861 L48.661,25.988 L59.982,3.406 L76.963,3.406 L65.642,25.988 L82.623,25.988 L82.623,59.861 ZM3.377,25.988 L14.698,3.406 L31.679,3.406 L20.358,25.988 L37.340,25.988 L37.340,59.861 L3.377,59.861 L3.377,25.988 Z"
                        />
                    </svg>

                    <p className='block relative text-base sm:text-lg text-white/70 font-Barlow-Sans mt-4 sm:mt-6 md:mt-8'>
                        Mollit anim laborum.Dvcuis aute iruxvfg dhjkolohr in re voluptate velit esscillumlore eu quife nrulla parihatur. Excghcepteur sfwsignjnt occa cupidatat non aute iruxvfg dhjinulpadeserunt mollitemnth incididbnt ut;o5tu layjobore mofllit anim. Mollit anim laborum.Dvcuis aute iruxvfg dhjkolohr in re voluptate velit esscillumlore eu quife nrulla parihatur. Excghcepteur sfwsignjn.
                    </p>

                    <div className='flex flex-row justify-start items-center mt-8 sm:mt-12 md:mt-16 gap-3 sm:gap-4 md:gap-5'>
                        <span className='block relative h-12 sm:h-14 md:h-16 w-[2px] bg-Custom-Orange'></span>
                        <div className='block relative box-border'>
                            <h3 className='block relative font-Barlow-Sans text-base sm:text-lg text-white'>Jessya Inn</h3>
                            <h3 className='block relative font-Barlow-Sans text-base sm:text-lg text-white/40 -top-1'>Co Founder</h3>
                        </div>
                    </div>
                </SwiperSlide>

                <SwiperSlide className='block relative w-full h-full'>
                    <svg
                        xmlns="http://www.w3.org/2000/svg"
                        xmlnsXlink="http://www.w3.org/1999/xlink"
                        width="86px"
                        height="63px"
                        className="w-16 sm:w-20 md:w-[86px]"
                    >
                        <path
                            fillRule="evenodd"
                            strokeWidth="1px"
                            stroke="rgb(255, 95, 19)"
                            fillOpacity="0"
                            fill="rgb(0, 0, 0)"
                            d="M82.623,59.861 L48.661,59.861 L48.661,25.988 L59.982,3.406 L76.963,3.406 L65.642,25.988 L82.623,25.988 L82.623,59.861 ZM3.377,25.988 L14.698,3.406 L31.679,3.406 L20.358,25.988 L37.340,25.988 L37.340,59.861 L3.377,59.861 L3.377,25.988 Z"
                        />
                    </svg>

                    <p className='block relative text-base sm:text-lg text-white/70 font-Barlow-Sans mt-4 sm:mt-6 md:mt-8'>
                        Mollit anim laborum.Dvcuis aute iruxvfg dhjkolohr in re voluptate velit esscillumlore eu quife nrulla parihatur. Excghcepteur sfwsignjnt occa cupidatat non aute iruxvfg dhjinulpadeserunt mollitemnth incididbnt ut;o5tu layjobore mofllit anim. Mollit anim laborum.Dvcuis aute iruxvfg dhjkolohr in re voluptate velit esscillumlore eu quife nrulla parihatur. Excghcepteur sfwsignjn.
                    </p>

                    <div className='flex flex-row justify-start items-center mt-8 sm:mt-12 md:mt-16 gap-3 sm:gap-4 md:gap-5'>
                        <span className='block relative h-12 sm:h-14 md:h-16 w-[2px] bg-Custom-Orange'></span>
                        <div className='block relative box-border'>
                            <h3 className='block relative font-Barlow-Sans text-base sm:text-lg text-white'>Jessya Inn</h3>
                            <h3 className='block relative font-Barlow-Sans text-base sm:text-lg text-white/40 -top-1'>Co Founder</h3>
                        </div>
                    </div>
                </SwiperSlide>

                <SwiperSlide className='block relative w-full h-full'>
                    <svg
                        xmlns="http://www.w3.org/2000/svg"
                        xmlnsXlink="http://www.w3.org/1999/xlink"
                        width="86px"
                        height="63px"
                        className="w-16 sm:w-20 md:w-[86px]"
                    >
                        <path
                            fillRule="evenodd"
                            strokeWidth="1px"
                            stroke="rgb(255, 95, 19)"
                            fillOpacity="0"
                            fill="rgb(0, 0, 0)"
                            d="M82.623,59.861 L48.661,59.861 L48.661,25.988 L59.982,3.406 L76.963,3.406 L65.642,25.988 L82.623,25.988 L82.623,59.861 ZM3.377,25.988 L14.698,3.406 L31.679,3.406 L20.358,25.988 L37.340,25.988 L37.340,59.861 L3.377,59.861 L3.377,25.988 Z"
                        />
                    </svg>

                    <p className='block relative text-base sm:text-lg text-white/70 font-Barlow-Sans mt-4 sm:mt-6 md:mt-8'>
                        Mollit anim laborum.Dvcuis aute iruxvfg dhjkolohr in re voluptate velit esscillumlore eu quife nrulla parihatur. Excghcepteur sfwsignjnt occa cupidatat non aute iruxvfg dhjinulpadeserunt mollitemnth incididbnt ut;o5tu layjobore mofllit anim. Mollit anim laborum.Dvcuis aute iruxvfg dhjkolohr in re voluptate velit esscillumlore eu quife nrulla parihatur. Excghcepteur sfwsignjn.
                    </p>

                    <div className='flex flex-row justify-start items-center mt-8 sm:mt-12 md:mt-16 gap-3 sm:gap-4 md:gap-5'>
                        <span className='block relative h-12 sm:h-14 md:h-16 w-[2px] bg-Custom-Orange'></span>
                        <div className='block relative box-border'>
                            <h3 className='block relative font-Barlow-Sans text-base sm:text-lg text-white'>Jessya Inn</h3>
                            <h3 className='block relative font-Barlow-Sans text-base sm:text-lg text-white/40 -top-1'>Co Founder</h3>
                        </div>
                    </div>
                </SwiperSlide>
            </Swiper>

            <div className='flex absolute right-4 sm:right-10 md:right-18 bottom-4 sm:bottom-5 md:bottom-6 flex-row box-border z-90 w-18 sm:w-20 md:w-22 justify-between gap-3 sm:gap-4'>
                <button className='custom-Prev flex justify-center items-center h-7 w-7 sm:h-8 sm:w-8 md:h-9 md:w-9 bg-transparent border border-white/30 rounded-full text-white/30 cursor-pointer text-xl sm:text-2xl ml-0 pl-0 right-1'> 
                    <i className="ri-arrow-left-s-line"></i> 
                </button>
                <button className='custom-Next flex justify-center items-center h-7 w-7 sm:h-8 sm:w-8 md:h-9 md:w-9 bg-transparent border border-white/80 rounded-full text-white/80 cursor-pointer text-xl sm:text-2xl ml-0 pl-0 right-1'> 
                    <i className="ri-arrow-right-s-line"></i> 
                </button>
            </div>
        </>
    );
}