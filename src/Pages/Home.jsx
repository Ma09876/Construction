import React from 'react'
import Navbar from '../Components/Navbar'
import HeroSection from '../Components/HeroSection'
import ServicesComp from '../Components/ServicesComp'
import WhoWeAre from '../Components/WhoWeAre'
import OurProjects from '../Components/OurProjects'
import Testimonial from '../Components/Testimonial'
import TalkWithUs from '../Components/TalkWithUs'
import OurTeam from '../Components/OurTeam'
import OurBlogs from '../Components/OurBlogs'
import Footer from '../Components/Footer'

const Home = () => {


  return (
    <div className='block relative w-screen box-border min-h-screen bg-white overflow-hidden'>
      <Navbar />
      <HeroSection />
      <ServicesComp />
      <WhoWeAre />
      <OurProjects />
      <TalkWithUs />
      <OurTeam />
      <Testimonial />
      <OurBlogs />
      <Footer />
    </div>
  )
}

export default Home
