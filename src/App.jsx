import { useState } from 'react'
import './App.css'
import { BrowserRouter, Route, Router, Routes } from 'react-router-dom' /** npm i react-router-dom */
import Home from './Pages/Home'
import About from './Pages/About'
import Projects from './Pages/Projects'
import Services from './Pages/Services'
import Blog from './Pages/Blog'
import Contact from './Pages/Contact'
import ProjectDetails from './Pages/ProjectDetails'
import ServiceDetails from './Pages/ServiceDetails'
import ElementPage from './Pages/ElementPage'
import DetailedBlog from './Pages/DetailedBlog'
import ScrollToTop from './Components/ScrollToTop'
import Loader from './Components/Loader'

function App() {


  return (
    <>
      <BrowserRouter>
      <Loader/>
      <ScrollToTop/>
        <Routes>
          <Route path='/' element={<Home/>}></Route>
          <Route path='/home' element={<Home/>}></Route>
          <Route path='/about' element={<About/>}></Route>
          <Route path='/projects' element={<Projects/>}></Route>
          <Route path='/services' element={<Services/>}></Route>
          <Route path='/blogs' element={<Blog/>}></Route>
          <Route path='/detailed-blog' element={<DetailedBlog/>}></Route>
          <Route path='/contact' element={<Contact/>}></Route>
          <Route path='/elements' element={<ElementPage/>}></Route>
          <Route path='/project-details' element={<ProjectDetails/>}></Route>
          <Route path='/services-details' element={<ServiceDetails/>}></Route>
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
