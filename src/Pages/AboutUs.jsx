import React from 'react'
import ServicesCard from '../Component/ServicesCard'
import Image26 from '../assets/Image 26.jpg'
import Image27 from '../assets/Image 27.jpg'
import Image28 from '../assets/Image 28.jpg'
import Image29 from '../assets/Image 29.jpg'

import Testimonials from '../Component/Testimonials'
import AboutUsCard from '../Component/AboutUsCard'


const AboutUs = () => {

  const personelData = [
    {
      id: 1,
      image: Image26,
      name: 'Jeremy Walker',
      title: 'CEO, Founder, Atty.',
      description:'Lorem ipsum dolor sit amet consectetur. Dui adipiscing aenean enim arcu sollicitudin ac nisi nec quis.'
    },
    {
      id: 2,
      image: Image27,
      name: 'Kathryn Ryan',
      title: 'CEO, Founder, Atty.',
      description:'Lorem ipsum dolor sit amet consectetur. Dui adipiscing aenean enim arcu sollicitudin ac nisi nec quis.'
    },
    {
      id: 3,
      image: Image28,
      name: 'Lawson Arnold',
      title: 'CEO, Founder, Atty.',
      description:'Lorem ipsum dolor sit amet consectetur. Dui adipiscing aenean enim arcu sollicitudin ac nisi nec quis.'
    },
    {
      id: 4,
      image: Image29,
      name: 'Patrik White',
      title: 'CEO, Founder, Atty.',
      description:'Lorem ipsum dolor sit amet consectetur. Dui adipiscing aenean enim arcu sollicitudin ac nisi nec quis.'
    },
  ]
  return (
    <div className='bg-[#EFF2F1] py-30'>
      <AboutUsCard />
      <div className='w-[80%] mx-auto mt-16'>
        <h2 className='text-4xl text-[#35322F] font-medium text-center mb-8'>Our Team</h2>
        <div className='grid grid-cols-4 gap-6'>
          {personelData.map((person) => (
            <div key={person.id} className='flex flex-col items-center text-center gap-4'>
              <img className='w-60 h-60 object-cover rounded-lg' src={person.image} alt={person.name} />
              <h3 className='font-medium text-2xl'>{person.name}</h3>
              <span className='text-[#35322F] font-medium'>{person.title}</span>
              <p className='text-[#87857D] font-medium text-sm'>{person.description}</p>
              <button className='text-[#3D3C3A] font-medium py-2 px-4 underline hover:no-underline'>Learn More</button>
            </div>
          ))}
        </div>
      </div>
      <Testimonials />
    </div>
  )
}

export default AboutUs