import React from 'react'
import Navbar from '../Components/Navbar'
import PageHeader from '../Components/PageHeader'
import OurProjects from '../Components/OurProjects'
import Footer from '../Components/Footer'

const Projects = () => {
  return (
    <div className='block relative w-screen box-border min-h-screen bg-white overflow-hidden'>
      <Navbar/>
      <PageHeader PageName="OUR PROJECTS" PagePath="HOME / PROJECT"/>
      <OurProjects/>
      <Footer/>
    </div>
  )
}

export default Projects
