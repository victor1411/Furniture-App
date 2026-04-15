import React from 'react'
import MaterialCard from '../Component/MaterialCard'
import AboutUsCard from '../Component/AboutUsCard'
import Testimonials from '../Component/Testimonials'
import HomeCard from '../Component/HomeCard'


const Home = () => {
  return (
    <div className='bg-[#EFF2F1]'>
      <MaterialCard />
      <AboutUsCard />
      <HomeCard />
      <Testimonials />
    </div>
  )
}

export default Home