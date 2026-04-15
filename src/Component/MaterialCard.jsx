import React from 'react'
import ShopCard from '../Component/ShopCard'
import { ShopContent } from '../Constant/ShopContent'
const MaterialCard = () => {
  return (
        <div className='py-12 grid grid-cols-2 gap-6 w-[80%] mx-auto'>
        <div className='flex flex-col justify-center gap-4 text-center'>
          <h2 className='font-medium font-inter text-[#35322F] text-4xl'>Crafted with excellent material.</h2>
          <p className='font-medium text-[#87857D] text-base'>Lorem ipsum dolor sit amet consectetur. Dui adipiscing aenean enim arcu sollicitudin ac nisi nec quis. Penatibus vitae et ultrices nisi urna elit porta elementum.</p>
          <button className='bg-[#2F2F2F] w-40 h-12 text-white rounded-full hover:bg-[#666766] hover:cursor-p'>Explore</button>
        </div>
        <div className='grid grid-cols-3 gap-6 mt-12'>
        {ShopContent.slice(0, 3).map((item) => (
          <ShopCard key={item.id} item={item} />
        ))}
        </div>
      </div>

  )
}

export default MaterialCard