import React from 'react'
import Navbar from '../Components/Navbar'
import Footer from '../Components/Footer'
import PageHeader from '../Components/PageHeader'

import Image from '../assets/Images/Service Detail.webp'

const ServiceDetails = () => {
  return (
    <div className='block relative w-screen box-border min-h-screen bg-white overflow-hidden'>
      <Navbar />
      <PageHeader PageName='Engineering techniques & implementation' PagePath='' />

      <div className='block relative w-full box-border px-4 sm:px-6 md:px-8 lg:px-10 py-8 sm:py-12 md:py-16 lg:py-50'>
        <img 
          src={Image} 
          alt="Thumbnail" 
          className='block relative w-full max-w-[1200px] mx-auto'
        />

        <div className='max-w-[1200px] mx-auto'>
          <p className='block relative text-black/70 text-sm sm:text-base md:text-[17px] font-Roboto font-normal mt-8 sm:mt-12 md:mt-16'>
            Mollit anim laborum.Dvcuis aute iruxvfg dhjkolohr in re voluptate velit esscillumlore eu quife nrulla parihatur. Excghcepteur sfwsignjnt occa cupidatat non aute iruxvfg dhjinulpadeserunt mollitemnth incididbnt ut;o5tu layjobore mofllit anim.Mollit anim laborum.Dvcuis aute iruxvfg.
          </p>
          <p className='block relative text-black/70 text-sm sm:text-base md:text-[17px] font-Roboto font-normal mt-4 sm:mt-5'>
            Mollit anim laborum.Dvcuis aute iruxvfg dhjkolohr in re voluptate velit esscillumlore eu quife nrulla parihatur. Excghcepteur sfwsignjnt occa cupidatat non aute iruxvfg dhjinulpadeserunt mollitemnth incididbnt ut;o5tu layjobore mofllit anim.Mollit anim laborum.Dvcuis aute iruxvfg.
          </p>

          <h1 className='block relative font-Teko-Sans font-bold text-3xl sm:text-3xl md:text-4xl text-Custom-Blue-Two mt-10 sm:mt-12 md:mt-14'>
            How can we help?
          </h1>
          <p className='block relative text-black/70 text-sm sm:text-base md:text-[17px] font-Roboto font-normal mt-4 sm:mt-5'>
            Mollit anim laborum.Dvcuis aute iruxvfg dhjkolohr in re voluptate velit esscillumlore eu quife nrulla parihatur. Excghcepteur sfwsignjnt occa cupidatat non aute iruxvfg dhjinulpadeserunt mollitemnth incididbnt ut;o5tu layjobore mofllit anim.Mollit anim laborum.Dvcuis aute iruxvfg.
          </p>
          <p className='block relative text-black/70 text-sm sm:text-base md:text-[17px] font-Roboto font-normal mt-4 sm:mt-5'>
            Mollit anim laborum.Dvcuis aute iruxvfg dhjkolohr in re voluptate velit esscillumlore eu quife nrulla parihatur. Excghcepteur sfwsignjnt occa cupidatat non aute iruxvfg dhjinulpadeserunt mollitemnth incididbnt ut;o5tu layjobore mofllit anim.Mollit anim laborum.Dvcuis aute iruxvfg.
          </p>
        </div>
      </div>
      <Footer />
    </div>
  )
}

export default ServiceDetails