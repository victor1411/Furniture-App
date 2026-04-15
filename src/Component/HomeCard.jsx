import React from 'react'
import SmallCircle from '../assets/Small Circles 3.png'
import Image20 from '../assets/Image 20.png'
import Image22 from '../assets/Image 22.png'
import Image24 from '../assets/Image 24.png'
import Image31 from '../assets/Image 31.jpg'
import Image32 from '../assets/Image 32.jpg'
import Image33 from '../assets/Image 33.jpg'

const HomeCard = () => {
  return (
    <div className='w-[90%] mx-auto py-20 gap-10 items-center'>
        <div className='grid grid-cols-2 gap-20'>
        <div className='relative h-125'>
        <img className='w-70 h-61.5 rounded-xl absolute -top-20 -left-4' src={SmallCircle} alt="small circle" />
        <img className='w-119.5 h-145 rounded-xl absolute z-10 left-20' src={Image33} alt="" />
        <img className='w-92.5 h-110.5 rounded-xl absolute z-20 top-73 left-110' src={Image32} alt="" />
        <img className='w-55 h-59.5 rounded-xl absolute top- left-150' src={Image31} alt="" />
        </div>
        <div className='justify-center items-center'>
        <h2 className='text-4xl font-medium text-[#35322F] py-10'>We Help You Make Modern Interior Design</h2>
        <p className='text-base text-[#87857D] font-medium'>Lorem ipsum dolor sit amet consectetur. Mi nullam amet amet nec aliquam ut amet metus lorem. Ut mauris tempor tellus fames semper bibendum nam. Pharetra imperdiet adipiscing mauris turpis nam lectus et mi. Tellus vulputate massa mauris nibh elementum nisl enim.</p>
        <ul className='text-base text-[#87857D] py-10 grid grid-cols-2 gap-4 font-medium'>
          <li className=''>Mi nullam amet amet nec aliquam ut metus lorem.</li>
          <li className=''>Mi nullam amet amet nec aliquam ut metus lorem.</li>
          <li className=''>Mi nullam amet amet nec aliquam ut metus lorem.</li>
          <li className=''>Mi nullam amet amet nec aliquam ut metus lorem.</li>
        </ul>
      <button className='bg-[#2F2F2F] w-40 h-12 text-white rounded-full hover:bg-[#666766] hover:cursor-p'>Explore</button>
        </div>
      </div>
      <div className='flex gap-10 items-center justify-center mt-96'>
        <img className='w-27 h-26.5 rounded-lg' src={Image24} alt="" />
        <div className="flex flex-col">
        <h3 className='font-semibold text-[#323232]'>Nordic Chair</h3>
        <p className='text-[#87857D]'>Lorem ipsum dolor sit amet consectetur. Dolor purus posuere.</p>
        <button className='text-[#383736]'>Read More</button>
        </div>
        <img className='w-27 h-26.5 rounded-lg' src={Image22} alt="" />
        <div className="flex flex-col">
        <h3 className='font-semibold text-[#323232]'>Kruzo Aero Chair</h3>
        <p className='text-[#87857D]'>Lorem ipsum dolor sit amet consectetur. Dolor purus posuere.</p>
        <button className='text-[#383736]'>Read More</button>
        </div>
        <img className='w-27 h-26.5 rounded-lg' src={Image20} alt="" />
        <div className="flex flex-col">
        <h3 className='font-semibold text-[#323232]'>Ergonomic Chair</h3>
        <p className='text-[#87857D]'>Lorem ipsum dolor sit amet consectetur. Dolor purus posuere.</p>
        <button className='text-[#383736]'>Read More</button>
        </div>
      </div>
    </div>
  )
}

export default HomeCard