import React from 'react'
import Navbar from '../Components/Navbar'
import PageHeader from '../Components/PageHeader'
import OurProjects from '../Components/OurProjects'
import WhoWeAre from '../Components/WhoWeAre'
import Testimonial from '../Components/Testimonial'
import OurTeam from '../Components/OurTeam'
import Footer from '../Components/Footer'

const About = () => {
  return (
    <div className='block relative w-screen box-border min-h-screen bg-white overflow-hidden'>
      <Navbar />
      <PageHeader PageName="ABOUT US" PagePath='HOME / PRODUCTS'/>
      <WhoWeAre/>
      <Testimonial/>
      <OurTeam/>
      <Footer/>
    </div>
  )
}

export default About
