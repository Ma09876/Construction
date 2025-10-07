import React, { act, useEffect, useRef, useState } from 'react'
import ProjectCard from './ProjectCard'

import Image1 from '../assets/Images/Proj1.webp'
import Image2 from '../assets/Images/Proj2.webp'
import Image3 from '../assets/Images/proj3.webp'
import Image4 from '../assets/Images/Proj4.webp'
import Image5 from '../assets/Images/Proj5.webp'
import Image6 from '../assets/Images/Proj6.webp'

import gsap from 'gsap'

const OurProjects = () => {
    const [active, setActive] = useState('ShowAll')

    const ShowAll = [
        {
            thumbnail: Image1
        },
        {
            thumbnail: Image2
        },
        {
            thumbnail: Image3
        },
        {
            thumbnail: Image4
        },
        {
            thumbnail: Image5
        },
        {
            thumbnail: Image6
        }
    ]

    const Intorior = [
        {
            thumbnail: Image1
        },
        {
            thumbnail: Image3
        },
        {
            thumbnail: Image2
        },
        {
            thumbnail: Image5
        },
        {
            thumbnail: Image4
        },
        {
            thumbnail: Image6
        }
    ]

    const Recent = [
        {
            thumbnail: Image4
        }, 
        {
            thumbnail: Image6
        },
        {
            thumbnail: Image2
        },
        {
            thumbnail: Image1
        },
        {
            thumbnail: Image5
        },
        {
            thumbnail: Image3
        },
    ]

    const BigBuildings = [
        {
            thumbnail: Image2
        },
        {
            thumbnail: Image6
        },
        {
            thumbnail: Image5
        },
        {
            thumbnail: Image4
        }, 
        {
            thumbnail: Image3
        },
        {
            thumbnail: Image1
        }
    ]

    const Park = [
        {
            thumbnail: Image2
        },
        {
            thumbnail: Image3
        },
        {
            thumbnail: Image5
        },
        {
            thumbnail: Image1
        },
        {
            thumbnail: Image6
        },
        {
            thumbnail: Image4
        }
    ]

    const dataToMap =
        active == 'ShowAll' ? ShowAll :
        active == 'Intorior' ? Intorior :
        active == 'Recent' ? Recent :
        active == 'BigBuildings' ? BigBuildings :
        active == 'Park' ? Park : []

    const cardsRef = useRef([])
    cardsRef.current = []

    const addToRef = (el) => {
        if(el && !cardsRef.current.includes(el)){
            cardsRef.current.push(el)
        }
    }

    useEffect(()=>{
        cardsRef.current.forEach(card => {
            gsap.fromTo(card, {opacity: 0}, {
                opacity: 1,
                duration: 1.5,
                delay: 0.5
            })
        })

        return
    }, [active, dataToMap])

    return (
        <div className='block relative w-screen min-h-screen bg-white box-border px-4 sm:px-6 md:px-8 lg:px-10 pt-20 sm:pt-25 md:pt-30 lg:pt-35 pb-10 sm:pb-15 md:pb-20'>
            <div className='flex flex-col md:flex-row justify-between w-full items-start md:items-end gap-6 md:gap-0'>
                <h1 className='block relative text-4xl sm:text-5xl md:text-6xl lg:text-[80px] text-Navbar-Blue font-Teko-Sans tracking-tight font-bold'>OUR PROJECTS</h1>

                <div className='flex flex-wrap md:flex-row justify-start md:justify-between gap-4 md:gap-8'>
                    <p onClick={()=>{setActive('ShowAll')}} className={`block duration-300 cursor-pointer ${active=='ShowAll'? 'text-Custom-Orange': "text-black"} relative text-sm md:text-md font-Poppins tracking-tight`}>Show All</p>
                    <p onClick={()=>{setActive('Intorior')}} className={`block duration-300 cursor-pointer ${active=='Intorior'? 'text-Custom-Orange': "text-black"} relative text-sm md:text-md font-Poppins tracking-tight`}>Intorior</p>
                    <p onClick={()=>{setActive('Recent')}} className={`block duration-300 cursor-pointer ${active=='Recent'? 'text-Custom-Orange': "text-black"} relative text-sm md:text-md font-Poppins tracking-tight`}>Recent</p>
                    <p onClick={()=>{setActive('BigBuildings')}} className={`block duration-300 cursor-pointer ${active=='BigBuildings'? 'text-Custom-Orange': "text-black"} relative text-sm md:text-md font-Poppins tracking-tight`}>Big Buildings</p>
                    <p onClick={()=>{setActive('Park')}} className={`block duration-300 cursor-pointer ${active=='Park'? 'text-Custom-Orange': "text-black"} relative text-sm md:text-md font-Poppins tracking-tight`}>Park</p>
                </div>
            </div>

            <div className='flex mt-8 md:mt-14 flex-wrap gap-4 sm:gap-5 justify-center sm:justify-between items-start w-full box-border'>
                {
                    dataToMap.map((data, ind)=>{
                        return <ProjectCard ref={addToRef} data={data} key={ind}/>
                    })
                }
            </div>
        </div>
    )
}

export default OurProjects