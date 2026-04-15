import React from 'react'
import { TestimonialsContent } from '../Constant/TestimonialsContent'
import Carousel from 'react-multi-carousel'
import 'react-multi-carousel/lib/styles.css'

const responsive = {
  desktop: {
    breakpoint: { max: 3000, min: 1024 },
    items: 1,
  },
  tablet: {
    breakpoint: { max: 1024, min: 640 },
    items: 1,
  },
  mobile: {
    breakpoint: { max: 640, min: 0 },
    items: 1,
  },
};

const Testimonials = () => {
  return (
    <div className='py-10 flex justify-center'>
      <div className='w-full max-w-4xl'>
        <h1 className='text-2xl font-medium text-center mt-15 h-11'>Testimonials</h1>
        <Carousel
          responsive={responsive}
          infinite
          autoPlay
          autoPlaySpeed={4000}
          showDots
          arrows={false}
          className='mx-auto'
        >
          {TestimonialsContent.map((item) => (
            <div key={item.id} className='text-center w-[50%] mx-auto'>
              <p className='mb-6   text-[#87857D] font-medium '>{item.feedback}</p>
              <img className='mx-auto w-24 h-24 rounded-full object-cover mb-4' src={item.image} alt={item.name} />
              <h3 className='text-lg font-semibold text-[#494949]'>{item.name}</h3>
              <p className='text-sm opacity-70 text-[#7B7C7B]'>{item.title}</p>
            </div>
          ))}
        </Carousel>
      </div>
    </div>
  )
}

export default Testimonials