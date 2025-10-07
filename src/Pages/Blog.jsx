import React from 'react'
import Navbar from '../Components/Navbar'
import Footer from '../Components/Footer'
import PageHeader from '../Components/PageHeader'
import BlogCardTwo from '../Components/BlogCardTwo'

import Blog1 from '../assets/Images/Alpha Blog 1.webp'
import Blog2 from '../assets/Images/Alpha Blog 2.webp'
import Blog3 from '../assets/Images/Alpha Blog 3.webp'
import Blog4 from '../assets/Images/Alpha Blog 4.webp'
import Blog5 from '../assets/Images/Alpha Blog 5.webp'

import Rpost1 from '../assets/Images/Rpost1.webp'
import Rpost2 from '../assets/Images/Rpost2.webp'
import Rpost3 from '../assets/Images/Rpost3.webp'
import Rpost4 from '../assets/Images/Rpost4.webp'
import Rpost5 from '../assets/Images/Rpost5.webp'
import Rpost6 from '../assets/Images/Rpost6.webp'

const Blog = () => {
  const data = [
    {
      thumbnail: Blog1,
      heading: "Google inks pact for new 35-storey office",
      sAbout: "That dominion stars lights dominion divide years for fourth have don't stars is that he earth it first without heaven in place seed it second morning saying."
    },
    {
      thumbnail: Blog2,
      heading: "Google inks pact for new 35-storey office",
      sAbout: "That dominion stars lights dominion divide years for fourth have don't stars is that he earth it first without heaven in place seed it second morning saying."
    },
    {
      thumbnail: Blog3,
      heading: "Google inks pact for new 35-storey office",
      sAbout: "That dominion stars lights dominion divide years for fourth have don't stars is that he earth it first without heaven in place seed it second morning saying."
    },
    {
      thumbnail: Blog4,
      heading: "Google inks pact for new 35-storey office",
      sAbout: "That dominion stars lights dominion divide years for fourth have don't stars is that he earth it first without heaven in place seed it second morning saying."
    },
    {
      thumbnail: Blog5,
      heading: "Google inks pact for new 35-storey office",
      sAbout: "That dominion stars lights dominion divide years for fourth have don't stars is that he earth it first without heaven in place seed it second morning saying."
    }
  ]
  return (
    <div className='block relative w-screen box-border min-h-screen bg-white overflow-hidden'>
      <Navbar />
      <PageHeader PageName='BLOGS' PagePath='HOME / BLOGS' />

      {/* Blogs Part */}
      <div className='flex flex-col-reverse lg:flex-row justify-between items-start gap-8 relative w-full box-border px-2 sm:px-4 md:px-10 mt-10 md:mt-30 pb-10 md:pb-20'>
        {/* Left Side (for blog cards) */}
        <div className='block relative box-border space-y-14 w-full lg:w-[68%]'>
          {
            data.map((data, ind) => {
              return <BlogCardTwo data={data} key={ind} />
            })
          }

          <div className='flex flex-row w-full justify-center items-center gap-3'>
            <div className='flex group cursor-pointer justify-center items-center relative w-10 h-10 sm:w-13 sm:h-13 border border-black/8'>
              <i className="ri-arrow-left-s-line group-hover:text-Custom-Orange duration-300 text-black/30 text-xl sm:text-2xl"></i>
            </div>

            <div className='flex group cursor-pointer justify-center items-center relative w-10 h-10 sm:w-13 sm:h-13 border border-black/8'>
              <p className='text-black/40 group-hover:text-Custom-Orange duration-300 text-sm sm:text-md font-medium'>1</p>
            </div>

            <div className='flex group cursor-pointer justify-center items-center relative w-10 h-10 sm:w-13 sm:h-13 border border-black/8'>
              <p className='text-black/40 group-hover:text-Custom-Orange duration-300 text-sm sm:text-md font-medium'>2</p>
            </div>

            <div className='flex group cursor-pointer justify-center items-center relative w-10 h-10 sm:w-13 sm:h-13 border border-black/8'>
              <i className="ri-arrow-right-s-line group-hover:text-Custom-Orange duration-300 text-black/30 text-xl sm:text-2xl"></i>
            </div>
          </div>
        </div>

        {/* Right Side (for ads and search bar) */}
        <div className='block relative w-full lg:w-[32%] flex-1 space-y-10 mb-10 lg:mb-0'>
          <div className='block relative px-3 sm:px-5 py-5 bg-[#fbf9ff]'>
            <div className='block relative w-full h-12'>
              <input type="text" placeholder='Search Keywords' className='block relative w-full bg-white pr-14 md:pr-20 outline-none text-black/80 text-base md:text-md px-4 md:px-6 h-full placeholder:text-black/40 py-2' />
              <button className='bg-Custom-Orange block absolute top-0 right-0 px-3 md:px-5 h-full font-Barlow-Sans tracking-tight text-white cursor-pointer text-sm md:text-base'><i className="ri-search-line"></i></button>
            </div>
            <button className='block relative w-full h-12 sm:h-16 mt-5 bg-white hover:bg-Custom-Orange hover:text-white duration-300 cursor-pointer border border-Custom-Orange text-Custom-Orange'>
              SEARCH
            </button>
          </div>

          <div className='block relative px-3 sm:px-5 py-5 bg-[#fbf9ff]'>
            <h1 className='block relative text-lg sm:text-xl text-black/60 font-Barlow-Sans font-semibold'>Category</h1>
            <span className='block relative w-full h-[1px] bg-black/10 mt-4'></span>
            <div className='block relative w-full box-border mt-10'>
              <button className='block relative text-base sm:text-[17px] py-3 border-b border-b-black/10 w-full text-left text-black/60 hover:text-Custom-Orange duration-300 cursor-pointer'>Restraunt Food (37)</button>
              <button className='block relative text-base sm:text-[17px] py-3 border-b border-b-black/10 w-full text-left text-black/60 hover:text-Custom-Orange duration-300 cursor-pointer'>Travel News (10)</button>
              <button className='block relative text-base sm:text-[17px] py-3 border-b border-b-black/10 w-full text-left text-black/60 hover:text-Custom-Orange duration-300 cursor-pointer'>Modern Technology (03)</button>
              <button className='block relative text-base sm:text-[17px] py-3 border-b border-b-black/10 w-full text-left text-black/60 hover:text-Custom-Orange duration-300 cursor-pointer'>Product (11)</button>
              <button className='block relative text-base sm:text-[17px] py-3 border-b border-b-black/10 w-full text-left text-black/60 hover:text-Custom-Orange duration-300 cursor-pointer'>Inspiration (21)</button>
              <button className='block relative text-base sm:text-[17px] py-3 border-b border-b-black/10 w-full text-left text-black/60 hover:text-Custom-Orange duration-300 cursor-pointer'>Health Care (09)</button>
            </div>
          </div>

          <div className='block relative px-3 sm:px-5 py-5 bg-[#fbf9ff]'>
            <h1 className='block relative text-lg sm:text-xl text-black/60 font-Barlow-Sans font-semibold'>Recent Post</h1>
            <span className='block relative w-full h-[1px] bg-black/10 mt-4'></span>
            <div className='block relative w-full box-border mt-10 space-y-6'>
              {[Rpost1, Rpost2, Rpost3, Rpost4].map((img, idx) => (
                <div key={idx} className='flex flex-row justify-start items-center h-16 sm:h-22 gap-3 sm:gap-5'>
                  <img src={img} alt="Thumbnail" className='block relative h-14 sm:h-full w-14 sm:w-auto object-cover' />
                  <div className='block relative w-full'>
                    <h1 className='block relative text-base sm:text-lg text-black/80 font-semibold truncate'>{
                      ["From life was you Fish...", "The Amazing Hubble", "Astronomy or Astrology", "Asteriod telescope"][idx]
                    }</h1>
                    <p className='block relative text-black/60 font-Barlow-Sans text-xs sm:text-md mt-1'>{
                      ["Januray 12, 2019", "02 Hours Ago", "03 Hours Ago", "01 Hours Ago"][idx]
                    }</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className='block relative px-3 sm:px-5 py-5 bg-[#fbf9ff]'>
            <h1 className='block relative text-lg sm:text-xl text-black/60 font-Barlow-Sans font-semibold'>Tag Clouds</h1>
            <span className='block relative w-full h-[1px] bg-black/10 mt-4'></span>
            <div className='flex flex-wrap relative w-full box-border mt-10 gap-2'>
              {["project","love","technology","travel","restraunt","life style","design","illustration"].map((tag, i) => (
                <button key={i} className='block relative bg-white border hover:bg-Custom-Orange hover:text-white duration-300 cursor-pointer border-black/10 px-4 py-2 text-xs sm:text-sm text-black/50'>{tag}</button>
              ))}
            </div>
          </div>

          <div className='block relative px-3 sm:px-5 py-5 bg-[#fbf9ff]'>
            <h1 className='block relative text-lg sm:text-xl text-black/60 font-Barlow-Sans font-semibold'>Instagram Feed</h1>
            <span className='block relative w-full h-[1px] bg-black/10 mt-4'></span>
            <div className='flex flex-wrap justify-between relative w-full box-border mt-10 gap-2 sm:gap-4'>
              {[Rpost1,Rpost2,Rpost3,Rpost4,Rpost5,Rpost6].map((img, idx) => (
                <img key={idx} src={img} alt="Post" className='block relative h-16 w-16 sm:h-25 sm:w-25 object-cover' />
              ))}
            </div>
          </div>

          <div className='block relative px-3 sm:px-5 py-5 bg-[#fbf9ff]'>
            <h1 className='block relative text-lg sm:text-xl text-black/60 font-Barlow-Sans font-semibold'>Newsletter</h1>
            <span className='block relative w-full h-[1px] bg-black/10 mt-4'></span>
            <div className='block relative w-full h-12 mt-10'>
              <input type="email" placeholder='Enter Email' className='block relative w-full bg-white outline-none text-black/80 text-base md:text-md px-4 md:px-6 h-full placeholder:text-black/40 py-2' />
            </div>
            <button className='block relative w-full h-12 sm:h-16 mt-5 bg-white hover:bg-Custom-Orange hover:text-white duration-300 cursor-pointer border border-Custom-Orange text-Custom-Orange'>
              SUBSCRIBE
            </button>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  )
}

export default Blog