import React from 'react'
import ServicesCard from '../Component/ServicesCard'

import Testimonials from '../Component/Testimonials'
import MaterialCard from '../Component/MaterialCard'

const Services = () => {
  return (
    <div className='bg-[#EFF2F1] '>
      
      <div className='w-[80%] mx-auto'>
        <ServicesCard />
        <ServicesCard />
        </div>
        <MaterialCard />
      <Testimonials />
    </div>
  )
}

export default Services