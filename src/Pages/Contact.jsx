import React from 'react'
import Navbar from '../Components/Navbar'
import Footer from '../Components/Footer'
import PageHeader from '../Components/PageHeader'

const Contact = () => {
  return (
    <div className='block relative w-screen box-border min-h-screen bg-white overflow-hidden'>
      <Navbar />
      <PageHeader PageName='Contact' PagePath='HOME / CONTACT' />
      <div className='block relative w-full box-border px-4 sm:px-6 md:px-8 lg:px-10 pt-20 md:pt-30 lg:pt-40 pb-20 md:pb-30 lg:pb-40'>
        <iframe 
          className='block relative w-full h-[300px] sm:h-[400px] md:h-[500px] lg:h-150' 
          allowFullScreen="" 
          loading="lazy" 
          style={{ border: 0 }} 
          src="https://www.google.com/maps/embed?pb=!1m28!1m12!1m3!1d51058.163680970436!2d72.97745815076306!3d33.61027326026139!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!4m13!3e6!4m5!1s0x38df9675aaaaaaab%3A0xc5180922c44eb86b!2zTmF0J2wgVW5pdiBvZiBTY2llbmNlcyAmIFRlY2hub2xvZ3kg2YbbjNi02YbZhCDbjNmI2YbbjNmI2LHYs9m524wg2KLZgSDYs9in2KbZhtiz2LIg2KfbjNmG2ojigKY!3m2!1d33.644187599999995!2d72.9921839!4m5!1s0x38df946f24e9fa83%3A0x5c0a503ad0bd55b4!2sOffice%20%23304-B%20Amna%20Plaza%2C%20near%20Radio%20Pakistan%2C%20Rawalpindi%2C%2046000!3m2!1d33.6035757!2d73.02643859999999!5e0!3m2!1sen!2s!4v1759764689788!5m2!1sen!2s" 
          referrerPolicy="no-referrer-when-downgrade" 
          frameborder="0">
        </iframe>

        <div className='flex flex-col lg:flex-row w-full items-start box-border mt-10 md:mt-15 lg:mt-20 justify-between gap-5 lg:gap-10'>
          {/* Left Side */}
          <div className='block relative w-full lg:flex-1 box-border'>
            <h1 className='block relative text-2xl sm:text-3xl text-black font-Barlow-Sans font-medium'>Get In Touch</h1>
            <div className='block relative w-full box-border mt-6 sm:mt-8 lg:mt-10'>
              <textarea 
                name="comment" 
                placeholder='Write Comment' 
                className='block relative w-full h-60 sm:h-70 md:h-80 border border-black/10 px-3 sm:px-5 py-3 sm:py-5 outline-none'
              ></textarea>

              <div className='flex flex-col sm:flex-row justify-between w-full gap-4 sm:gap-6 lg:gap-8 mt-4 sm:mt-6 lg:mt-8 box-border items-center'>
                <input 
                  type="text" 
                  placeholder='Name' 
                  className='block relative w-full sm:flex-1 h-12 sm:h-13 border border-black/10 px-3 sm:px-5 outline-none' 
                />
                <input 
                  type="text" 
                  placeholder='Email' 
                  className='block relative w-full sm:flex-1 h-12 sm:h-13 border border-black/10 px-3 sm:px-5 outline-none' 
                />
              </div>

              <input 
                type="text" 
                placeholder='Subject' 
                className='block relative w-full flex-1 h-12 sm:h-13 mt-4 sm:mt-6 lg:mt-8 border border-black/10 px-3 sm:px-5 outline-none' 
              />
              <button className='block relative w-32 sm:w-36 lg:w-40 h-14 sm:h-15 lg:h-16 mt-6 sm:mt-8 lg:mt-10 bg-white hover:bg-Custom-Orange hover:text-white duration-300 cursor-pointer border border-Custom-Orange text-Custom-Orange'>
                SEND
              </button>
            </div>
          </div>

          {/* Right Side */}
          <div className='block relative w-full lg:w-90 box-border space-y-6 sm:space-y-8 lg:space-y-10 mt-10 lg:mt-16'>
            <div className='flex flex-row justify-start items-center gap-3 sm:gap-4'>
              <i className="ri-home-9-line text-3xl sm:text-4xl text-black/40"></i>
              <div className='block relative box-border'>
                <p className='block relative text-base sm:text-lg font-Barlow-Sans text-black'>Buttonwood, California.</p>
                <p className='block relative text-base sm:text-lg font-Barlow-Sans text-black/50 leading-tight'>Rosemead, CA 91770</p>
              </div>
            </div>

            <div className='flex flex-row justify-start items-center gap-3 sm:gap-4'>
              <i className="ri-smartphone-line text-3xl sm:text-4xl text-black/40"></i>
              <div className='block relative box-border'>
                <p className='block relative text-base sm:text-lg font-Barlow-Sans text-black'>+1 253 565 2365</p>
                <p className='block relative text-base sm:text-lg font-Barlow-Sans text-black/50 leading-tight'>Mon to Fri 9am to 6pm</p>
              </div>
            </div>

            <div className='flex flex-row justify-start items-center gap-3 sm:gap-4'>
              <i className="ri-mail-line text-3xl sm:text-4xl text-black/40"></i>
              <div className='block relative box-border'>
                <p className='block relative text-base sm:text-lg font-Barlow-Sans text-black'>support@colorlib.com</p>
                <p className='block relative text-base sm:text-lg font-Barlow-Sans text-black/50 leading-tight'>Send us your query anytime!</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  )
}

export default Contact