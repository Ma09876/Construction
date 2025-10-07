import React from 'react'
import PageHeader from '../Components/PageHeader'
import Navbar from '../Components/Navbar'
import Footer from '../Components/Footer'

import Rpost1 from '../assets/Images/Rpost1.webp'
import Rpost2 from '../assets/Images/Rpost2.webp'
import Rpost3 from '../assets/Images/Rpost3.webp'
import Rpost4 from '../assets/Images/Rpost4.webp'
import Rpost5 from '../assets/Images/Rpost5.webp'
import Rpost6 from '../assets/Images/Rpost6.webp'

import Blog1 from '../assets/Images/Alpha Blog 1.webp'
import ProfilePic1 from '../assets/Images/HarvardMilan.webp'

import comment1 from '../assets/Images/Comment1.webp'
import comment2 from '../assets/Images/Comment 2.webp'
import comment3 from '../assets/Images/Comment 3.webp'

const DetailedBlog = () => {
  return (
    <div className='block relative w-screen box-border min-h-screen bg-white overflow-hidden'>
      <Navbar />
      <PageHeader PageName='SINGLE BLOG' PagePath='HOME / SINGLE BLOG' />
      <div className='flex flex-col lg:flex-row justify-between items-start gap-8 relative w-full box-border px-4 sm:px-6 md:px-8 lg:px-10 mt-30 pb-20'>
        {/* Left Side Start */}
        <div className='block relative box-border space-y-14 w-full lg:w-auto'>
          <div className='block relative box-border w-full lg:w-210 bg-white pb-10'>
            <div className='block relative box-border w-full'>
              <img src={Blog1} alt="Blog Thumbnail" className='w-full object-cover' />

              <div className='flex justify-center items-center absolute -bottom-6 left-4 sm:left-6 md:left-8 lg:left-10 h-16 w-16 sm:h-20 sm:w-20 md:h-24 md:w-24 rounded-md bg-Custom-Orange'>
                <div className='block relative box-border'>
                  <h1 className='block relative text-2xl sm:text-2xl md:text-3xl text-center font-Barlow-Sans text-white font-medium'>15</h1>
                  <h2 className='block relative text-base sm:text-base md:text-lg text-center font-Barlow-Sans text-white font-light'>Jan</h2>
                </div>
              </div>
            </div>

            <div className='block relative w-full pt-10 overflow-hidden'>
              <h1 className='block relative text-xl sm:text-2xl md:text-[25px] w-full leading-tight mt-4 sm:mt-5 md:mt-6 font-semibold text-black/80 hover:text-Custom-Orange duration-300 cursor-pointer font-Barlow-Sans'>Second divided from form fish beast made every of seas all gathered us saying he our</h1>

              <div className='flex flex-row box-border items-center gap-4 mt-8 flex-wrap'>
                <div className='flex group flex-row justify-start items-center gap-2 box-border'>
                  <i className="ri-user-3-fill group-hover:text-Custom-Orange cursor-pointer duration-300 text-xl text-black/35"></i>
                  <p className='block relative text-black/35 group-hover:text-Custom-Orange cursor-pointer duration-300 text-sm md:text-[14.5px] font-Roboto font-normal'>Travel, Lifestyle</p>
                </div>

                <span className='hidden sm:block relative h-4 w-[1px] bg-black'></span>

                <div className='flex group flex-row justify-start items-center gap-2 box-border'>
                  <i className="ri-question-answer-fill group-hover:text-Custom-Orange cursor-pointer duration-300 text-xl text-black/35"></i>
                  <p className='block relative text-black/35 group-hover:text-Custom-Orange cursor-pointer duration-300 text-sm md:text-[14.5px] font-Roboto font-normal'>03 Comments</p>
                </div>
              </div>

              <p className='block relative text-black/70 text-sm md:text-[17px] font-Roboto font-normal mt-10'>MCSE boot camps have its supporters and its detractors. Some people do not understand why you should have to spend money on boot camp when you can get the MCSE study materials yourself at a fraction of the camp price. However, who has the willpower</p>
              <p className='block relative text-black/70 text-sm md:text-[17px] font-Roboto font-normal mt-10'>MCSE boot camps have its supporters and its detractors. Some people do not understand why you should have to spend money on boot camp when you can get the MCSE study materials yourself at a fraction of the camp price. However, who has the willpower to actually sit through a self-imposed MCSE training. who has the willpower to actually</p>

              <div className='block relative px-4 sm:px-6 md:px-8 lg:px-10 mt-8 py-10 w-full box-border bg-[#f3effa]'>
                <div className='block relative w-full box-border bg-white px-4 sm:px-6 md:px-8 lg:px-10 py-10'>
                  <span className='block absolute h-full top-0 left-0 w-[2px] bg-black'></span>
                  <p className='block relative text-black/60 italic text-sm md:text-[17px] font-Roboto font-normal'>MCSE boot camps have its supporters and its detractors. Some people do not understand why you should have to spend money on boot camp when you can get the MCSE study materials yourself at a fraction of the camp price. However, who has the willpower to actually sit through a self-imposed MCSE training.</p>
                </div>
              </div>

              <p className='block relative text-black/70 text-sm md:text-[17px] font-Roboto font-normal mt-10'>MCSE boot camps have its supporters and its detractors. Some people do not understand why you should have to spend money on boot camp when you can get the MCSE study materials yourself at a fraction of the camp price. However, who has the willpower</p>
              <p className='block relative text-black/70 text-sm md:text-[17px] font-Roboto font-normal mt-10'>MCSE boot camps have its supporters and its detractors. Some people do not understand why you should have to spend money on boot camp when you can get the MCSE study materials yourself at a fraction of the camp price. However, who has the willpower to actually sit through a self-imposed MCSE training. who has the willpower to actually</p>

              <div className='flex group flex-row justify-start items-center gap-2 box-border mt-8'>
                <i className="ri-heart-fill group-hover:text-Custom-Orange cursor-pointer duration-300 text-xl text-black"></i>
                <p className='block relative text-black group-hover:text-Custom-Orange cursor-pointer duration-300 text-sm md:text-[14.5px] font-Roboto font-normal'>Lily and 4 People Like This</p>
              </div>

              <div className='flex flex-col sm:flex-row w-full box-border justify-between items-start sm:items-center mt-10 gap-6 sm:gap-4'>
                <div className='flex cursor-pointer group flex-row justify-start items-center h-22 gap-5'>
                  <div className='block relative h-16 w-16 sm:h-20 sm:w-20'>
                    <img src={Rpost6} alt="Thumbnail" className='block relative h-full w-full object-cover' />
                    <span className='block opacity-0 duration-300 group-hover:opacity-100 absolute h-full w-full bg-black/30 top-0 left-0'></span>
                    <i className="ri-arrow-left-line opacity-0 duration-300 group-hover:opacity-100 text-white block absolute text-3xl top-1/2 left-1/2 -translate-y-1/2 -translate-x-1/2"></i>
                  </div>
                  <div className='block relative'>
                    <p className='block relative text-black/60 font-Barlow-Sans text-sm sm:text-md'>Prev Post</p>
                    <h1 className='block hover:text-Custom-Orange duration-300 relative text-base sm:text-lg text-black/80 font-semibold'>Space The Final Frontier</h1>
                  </div>
                </div>

                <div className='flex group cursor-pointer flex-row justify-start items-center h-22 gap-5'>
                  <div className='block relative order-2 sm:order-none h-16 w-16 sm:h-20 sm:w-20'>
                    <img src={Rpost1} alt="Thumbnail" className='block relative h-full w-full object-cover' />
                    <span className='block opacity-0 duration-300 group-hover:opacity-100 absolute h-full w-full bg-black/30 top-0 left-0'></span>
                    <i className="ri-arrow-right-line opacity-0 duration-300 group-hover:opacity-100 text-white block absolute text-3xl top-1/2 left-1/2 -translate-y-1/2 -translate-x-1/2"></i>
                  </div>
                  <div className='block relative order-1 sm:order-none'>
                    <p className='block relative text-black/60 font-Barlow-Sans text-sm sm:text-md text-left sm:text-right'>Next Post</p>
                    <h1 className='block relative hover:text-Custom-Orange duration-300 text-base sm:text-lg text-black/80 text-left sm:text-right font-semibold'>Telescopes 101</h1>
                  </div>
                </div>
              </div>

              <div className='flex flex-col sm:flex-row justify-start items-start sm:items-center gap-6 sm:gap-8 relative w-full py-10 px-4 sm:px-6 md:px-8 lg:px-10 mt-14 bg-[#fbf9ff]'>
                <img src={ProfilePic1} alt="Profile Pic" className='block relative h-20 w-20 sm:h-26 sm:w-26 rounded-full object-cover' />
                <div className='block relative flex-1 box-border'>
                  <h1 className='block relative text-md text-black font-Barlow-Sans hover:text-Custom-Orange duration-300 cursor-pointer font-semibold'>Harvard milan</h1>
                  <p className='block relative text-sm sm:text-md font-Barlow-Sans text-black/70 leading-tight mt-2'>Second divided from form fish beast made. Every of seas all gathered use saying you're, he our dominion twon Second divided from</p>
                </div>
              </div>

              <span className='block relative w-full h-[1px] bg-black/10 mt-20 mb-20'></span>

              <h1 className='block relative text-xl text-black font-Barlow-Sans font-medium'>05 Comments</h1>
              <div className='block relative w-full box-border mt-10 space-y-10'>
                {/* Comments section - keeping the same structure but making it responsive */}
                {/* Card 1 */}
                <div className='flex flex-col sm:flex-row justify-start items-start sm:items-center gap-4 sm:gap-8 relative w-full'>
                  <img src={comment1} alt="Profile Pic" className='block relative h-16 w-16 sm:h-20 sm:w-20 rounded-full object-cover' />
                  <div className='block relative flex-1 box-border'>
                    <p className='block relative text-sm sm:text-md font-Barlow-Sans text-black/70 leading-tight mt-2'>Multiply sea night grass fourth day sea lesser rule open subdue female fill which them Blessed, give fill lesser bearing multiply sea night grass fourth day sea lesser</p>

                    <div className='flex flex-col sm:flex-row justify-between items-start sm:items-end w-full mt-5 gap-2 sm:gap-0'>
                      <div className='flex flex-row items-center box-border gap-4 sm:gap-6'>
                        <h1 className='block relative text-sm sm:text-md text-black font-Barlow-Sans hover:text-Custom-Orange duration-300 cursor-pointer font-medium'>Emilly Blunt</h1>
                        <p className='block relative text-xs sm:text-sm font-Barlow-Sans text-black/50 leading-tight'>December 4, 2017 at 3:12 pm</p>
                      </div>
                      <p className='block relative text-xs sm:text-sm font-Barlow-Sans text-black/50 leading-tight hover:text-Custom-Orange duration-300 cursor-pointer'>REPLY</p>
                    </div>
                  </div>
                </div>

                {/* Card 2 - Similar structure to Card 1 */}
                <div className='flex flex-col sm:flex-row justify-start items-start sm:items-center gap-4 sm:gap-8 relative w-full'>
                  <img src={comment2} alt="Profile Pic" className='block relative h-16 w-16 sm:h-20 sm:w-20 rounded-full object-cover' />
                  <div className='block relative flex-1 box-border'>
                    <p className='block relative text-sm sm:text-md font-Barlow-Sans text-black/70 leading-tight mt-2'>Multiply sea night grass fourth day sea lesser rule open subdue female fill which them Blessed, give fill lesser bearing multiply sea night grass fourth day sea lesser</p>

                    <div className='flex flex-col sm:flex-row justify-between items-start sm:items-end w-full mt-5 gap-2 sm:gap-0'>
                      <div className='flex flex-row items-center box-border gap-4 sm:gap-6'>
                        <h1 className='block relative text-sm sm:text-md text-black font-Barlow-Sans hover:text-Custom-Orange duration-300 cursor-pointer font-medium'>Emilly Blunt</h1>
                        <p className='block relative text-xs sm:text-sm font-Barlow-Sans text-black/50 leading-tight'>December 4, 2017 at 3:12 pm</p>
                      </div>
                      <p className='block relative text-xs sm:text-sm font-Barlow-Sans text-black/50 leading-tight hover:text-Custom-Orange duration-300 cursor-pointer'>REPLY</p>
                    </div>
                  </div>
                </div>

                {/* Card 3 - Similar structure to Card 1 */}
                <div className='flex flex-col sm:flex-row justify-start items-start sm:items-center gap-4 sm:gap-8 relative w-full'>
                  <img src={comment3} alt="Profile Pic" className='block relative h-16 w-16 sm:h-20 sm:w-20 rounded-full object-cover' />
                  <div className='block relative flex-1 box-border'>
                    <p className='block relative text-sm sm:text-md font-Barlow-Sans text-black/70 leading-tight mt-2'>Multiply sea night grass fourth day sea lesser rule open subdue female fill which them Blessed, give fill lesser bearing multiply sea night grass fourth day sea lesser</p>

                    <div className='flex flex-col sm:flex-row justify-between items-start sm:items-end w-full mt-5 gap-2 sm:gap-0'>
                      <div className='flex flex-row items-center box-border gap-4 sm:gap-6'>
                        <h1 className='block relative text-sm sm:text-md text-black font-Barlow-Sans hover:text-Custom-Orange duration-300 cursor-pointer font-medium'>Emilly Blunt</h1>
                        <p className='block relative text-xs sm:text-sm font-Barlow-Sans text-black/50 leading-tight'>December 4, 2017 at 3:12 pm</p>
                      </div>
                      <p className='block relative text-xs sm:text-sm font-Barlow-Sans text-black/50 leading-tight hover:text-Custom-Orange duration-300 cursor-pointer'>REPLY</p>
                    </div>
                  </div>
                </div>
              </div>

              <span className='block relative w-full h-[1px] bg-black/10 mt-20 mb-20'></span>

              <h1 className='block relative text-xl text-black font-Barlow-Sans font-medium'>Leave a Reply</h1>

              <div className='block relative w-full box-border mt-10'>
                <textarea name="comment" placeholder='Write Comment' className='block relative w-full h-60 sm:h-80 border border-black/10 px-4 sm:px-5 py-4 sm:py-5 outline-none text-sm sm:text-base'></textarea>

                <div className='flex flex-col sm:flex-row justify-between w-full gap-4 sm:gap-8 mt-8 box-border items-center'>
                  <input type="text" placeholder='Name' className='block relative w-full sm:flex-1 h-12 sm:h-13 border border-black/10 px-4 sm:px-5 outline-none text-sm sm:text-base' />
                  <input type="text" placeholder='Email' className='block relative w-full sm:flex-1 h-12 sm:h-13 border border-black/10 px-4 sm:px-5 outline-none text-sm sm:text-base' />
                </div>
                <button className='block relative w-full sm:w-62 h-14 sm:h-16 mt-10 bg-white hover:bg-Custom-Orange hover:text-white duration-300 cursor-pointer border border-Custom-Orange text-Custom-Orange text-sm sm:text-base'>
                  SEND MESSAGE
                </button>
              </div>
            </div>
          </div>
        </div>
        {/* Left Side End */}

        {/* Right Side */}
        <div className='block relative w-full lg:flex-1 space-y-10'>
          <div className='block relative px-4 sm:px-5 py-4 sm:py-5 bg-[#fbf9ff]'>
            <div className='block relative w-full h-12'>
              <input type="text" placeholder='Search Keywords' className='block relative w-full bg-white pr-12 sm:pr-14 md:pr-20 outline-none text-black/80 text-sm sm:text-base md:text-md px-3 sm:px-4 md:px-6 h-full placeholder:text-black/40 py-2' />
              <button className='bg-Custom-Orange block absolute top-0 right-0 px-3 sm:px-4 md:px-5 h-full font-Barlow-Sans tracking-tight text-white cursor-pointer text-sm md:text-base'><i className="ri-search-line"></i></button>
            </div>

            <button className='block relative w-full h-14 sm:h-16 mt-5 bg-white hover:bg-Custom-Orange hover:text-white duration-300 cursor-pointer border border-Custom-Orange text-Custom-Orange text-sm sm:text-base'>
              SEARCH
            </button>
          </div>

          <div className='block relative px-4 sm:px-5 py-4 sm:py-5 bg-[#fbf9ff]'>
            <h1 className='block relative text-lg sm:text-xl text-black/60 font-Barlow-Sans font-semibold'>Category</h1>
            <span className='block relative w-full h-[1px] bg-black/10 mt-4'></span>
            <div className='block relative w-full box-border mt-8 sm:mt-10'>
              <button className='block relative text-sm sm:text-[17px] py-3 border-b border-b-black/10 w-full text-left text-black/60 hover:text-Custom-Orange duration-300 cursor-pointer'>Restraunt Food (37)</button>
              <button className='block relative text-sm sm:text-[17px] py-3 border-b border-b-black/10 w-full text-left text-black/60 hover:text-Custom-Orange duration-300 cursor-pointer'>Travel News (10)</button>
              <button className='block relative text-sm sm:text-[17px] py-3 border-b border-b-black/10 w-full text-left text-black/60 hover:text-Custom-Orange duration-300 cursor-pointer'>Modern Technology (03)</button>
              <button className='block relative text-sm sm:text-[17px] py-3 border-b border-b-black/10 w-full text-left text-black/60 hover:text-Custom-Orange duration-300 cursor-pointer'>Product (11)</button>
              <button className='block relative text-sm sm:text-[17px] py-3 border-b border-b-black/10 w-full text-left text-black/60 hover:text-Custom-Orange duration-300 cursor-pointer'>Inspiration (21)</button>
              <button className='block relative text-sm sm:text-[17px] py-3 border-b border-b-black/10 w-full text-left text-black/60 hover:text-Custom-Orange duration-300 cursor-pointer'>Health Care (09)</button>
            </div>
          </div>

          <div className='block relative px-4 sm:px-5 py-4 sm:py-5 bg-[#fbf9ff]'>
            <h1 className='block relative text-lg sm:text-xl text-black/60 font-Barlow-Sans font-semibold'>Recent Post</h1>
            <span className='block relative w-full h-[1px] bg-black/10 mt-4'></span>

            <div className='block relative w-full box-border mt-8 sm:mt-10 space-y-6'>
              {/* Recent posts with responsive adjustments */}
              <div className='flex flex-row justify-start items-center h-18 sm:h-22 gap-4 sm:gap-5'>
                <img src={Rpost1} alt="Thumbnail" className='block relative h-full w-auto object-cover' />
                <div className='block relative w-full'>
                  <h1 className='block relative text-base sm:text-lg text-black/80 font-semibold'>From life was you Fish...</h1>
                  <p className='block relative text-black/60 font-Barlow-Sans text-sm sm:text-md mt-1'>Januray 12, 2019</p>
                </div>
              </div>

              <div className='flex flex-row justify-start items-center h-18 sm:h-22 gap-4 sm:gap-5'>
                <img src={Rpost2} alt="Thumbnail" className='block relative h-full w-auto object-cover' />
                <div className='block relative w-full'>
                  <h1 className='block relative text-base sm:text-lg text-black/80 font-semibold'>The Amazing Hubble</h1>
                  <p className='block relative text-black/60 font-Barlow-Sans text-sm sm:text-md mt-1'>02 Hours Ago</p>
                </div>
              </div>

              <div className='flex flex-row justify-start items-center h-18 sm:h-22 gap-4 sm:gap-5'>
                <img src={Rpost3} alt="Thumbnail" className='block relative h-full w-auto object-cover' />
                <div className='block relative w-full'>
                  <h1 className='block relative text-base sm:text-lg text-black/80 font-semibold'>Astronomy or Astrology</h1>
                  <p className='block relative text-black/60 font-Barlow-Sans text-sm sm:text-md mt-1'>03 Hours Ago</p>
                </div>
              </div>

              <div className='flex flex-row justify-start items-center h-18 sm:h-22 gap-4 sm:gap-5'>
                <img src={Rpost4} alt="Thumbnail" className='block relative h-full w-auto object-cover' />
                <div className='block relative w-full'>
                  <h1 className='block relative text-base sm:text-lg text-black/80 font-semibold'>Asteriod telescope</h1>
                  <p className='block relative text-black/60 font-Barlow-Sans text-sm sm:text-md mt-1'>01 Hours Ago</p>
                </div>
              </div>
            </div>
          </div>

          <div className='block relative px-4 sm:px-5 py-4 sm:py-5 bg-[#fbf9ff]'>
            <h1 className='block relative text-lg sm:text-xl text-black/60 font-Barlow-Sans font-semibold'>Tag Clouds</h1>
            <span className='block relative w-full h-[1px] bg-black/10 mt-4'></span>
            <div className='flex flex-wrap relative w-full box-border mt-8 sm:mt-10 gap-2'>
              <button className='block relative bg-white border hover:bg-Custom-Orange hover:text-white duration-300 cursor-pointer border-black/10 px-3 sm:px-4 py-1.5 sm:py-2 text-xs sm:text-sm text-black/50'>project</button>
              <button className='block relative bg-white border hover:bg-Custom-Orange hover:text-white duration-300 cursor-pointer border-black/10 px-3 sm:px-4 py-1.5 sm:py-2 text-xs sm:text-sm text-black/50'>love</button>
              <button className='block relative bg-white border hover:bg-Custom-Orange hover:text-white duration-300 cursor-pointer border-black/10 px-3 sm:px-4 py-1.5 sm:py-2 text-xs sm:text-sm text-black/50'>technology</button>
              <button className='block relative bg-white border hover:bg-Custom-Orange hover:text-white duration-300 cursor-pointer border-black/10 px-3 sm:px-4 py-1.5 sm:py-2 text-xs sm:text-sm text-black/50'>travel</button>
              <button className='block relative bg-white border hover:bg-Custom-Orange hover:text-white duration-300 cursor-pointer border-black/10 px-3 sm:px-4 py-1.5 sm:py-2 text-xs sm:text-sm text-black/50'>restraunt</button>
              <button className='block relative bg-white border hover:bg-Custom-Orange hover:text-white duration-300 cursor-pointer border-black/10 px-3 sm:px-4 py-1.5 sm:py-2 text-xs sm:text-sm text-black/50'>life style</button>
              <button className='block relative bg-white border hover:bg-Custom-Orange hover:text-white duration-300 cursor-pointer border-black/10 px-3 sm:px-4 py-1.5 sm:py-2 text-xs sm:text-sm text-black/50'>design</button>
              <button className='block relative bg-white border hover:bg-Custom-Orange hover:text-white duration-300 cursor-pointer border-black/10 px-3 sm:px-4 py-1.5 sm:py-2 text-xs sm:text-sm text-black/50'>illustration</button>
            </div>
          </div>

          <div className='block relative px-4 sm:px-5 py-4 sm:py-5 bg-[#fbf9ff]'>
            <h1 className='block relative text-lg sm:text-xl text-black/60 font-Barlow-Sans font-semibold'>Instagram Feed</h1>
            <span className='block relative w-full h-[1px] bg-black/10 mt-4'></span>
            <div className='grid grid-cols-2 sm:grid-cols-3 gap-4 relative w-full box-border mt-8 sm:mt-10'>
              <img src={Rpost1} alt="Post" className='block relative w-full h-24 sm:h-28 object-cover' />
              <img src={Rpost2} alt="Post" className='block relative w-full h-24 sm:h-28 object-cover' />
              <img src={Rpost3} alt="Post" className='block relative w-full h-24 sm:h-28 object-cover' />
              <img src={Rpost4} alt="Post" className='block relative w-full h-24 sm:h-28 object-cover' />
              <img src={Rpost5} alt="Post" className='block relative w-full h-24 sm:h-28 object-cover' />
              <img src={Rpost6} alt="Post" className='block relative w-full h-24 sm:h-28 object-cover' />
            </div>
          </div>

          <div className='block relative px-4 sm:px-5 py-4 sm:py-5 bg-[#fbf9ff]'>
            <h1 className='block relative text-lg sm:text-xl text-black/60 font-Barlow-Sans font-semibold'>Newsletter</h1>
            <span className='block relative w-full h-[1px] bg-black/10 mt-4'></span>
            <div className='block relative w-full h-12 mt-8 sm:mt-10'>
              <input type="email" placeholder='Enter Email' className='block relative w-full bg-white outline-none text-black/80 text-sm sm:text-base md:text-md px-3 sm:px-4 md:px-6 h-full placeholder:text-black/40 py-2' />
            </div>
            <button className='block relative w-full h-14 sm:h-16 mt-5 bg-white hover:bg-Custom-Orange hover:text-white duration-300 cursor-pointer border border-Custom-Orange text-Custom-Orange text-sm sm:text-base'>
              SUBSCRIBE
            </button>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  )
}

export default DetailedBlog