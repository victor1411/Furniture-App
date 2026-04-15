import React from 'react'
import Image30 from '../assets/Image 30.jpg'
import small_circle from '../assets/Small Circles 2.png'
import ServicesCard from '../Component/ServicesCard' 

const AboutUsCard = () => {
  return (
         <div className='w-[85%] mx-auto'>
        <div className='grid grid-cols-2 gap-8 items-center'>
          <div>
            <h2 className='text-4xl text-[#35322F] font-medium mb-4'>Why Choose Us</h2>
            <p className='text-[#87857D] text-base font-medium mb-6'>Lorem ipsum dolor sit amet consectetur. Dui adipiscing aenean enim arcu sollicitudin ac nisi nec quis. Penatibus vitae et ultrices nisi urna elit porta elementum.</p>
            <ServicesCard cols='grid-cols-2' />
          </div>
          <div className='relative ml-20'>
            <img className='w-70 h-61.5 absolute -top-20 -left-4' src={small_circle} alt="" />
            <img className='w-126 h-143.5 rounded-xl relative z-10 left-20' src={Image30} alt="" />
          </div>
        </div>
      </div>
  )
}

export default AboutUsCard