import React from 'react'
import ShopCard from '../Component/ShopCard'
import { ShopContent } from '../Constant/ShopContent'

const Shop = () => {
  return (
    <div className='bg-[#EFF2F1] py-10'>
      <div className='w-[90%] mx-auto grid grid-cols-4 gap-2 border-0'>
        {ShopContent.map((item) => (
          <ShopCard key={item.id} item={item} />
        ))}
      </div>
    </div>
  )
}

export default Shop