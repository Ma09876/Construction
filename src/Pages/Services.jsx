import React from 'react'
import Navbar from '../Components/Navbar'
import PageHeader from '../Components/PageHeader'
import ServicesPageInfo from '../Components/ServicesPageInfo'
import Footer from '../Components/Footer'

const Services = () => {
  return (
    <div className='block relative w-screen box-border min-h-screen bg-white overflow-hidden'>
      <Navbar/>
      <PageHeader PageName='SERVICES' PagePath='HOME / SERVICES'/>
      <ServicesPageInfo/>
      <Footer/>
    </div>
  )
}

export default Services
