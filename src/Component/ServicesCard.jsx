import React from 'react'
import support from '../assets/support-icon.png'
import truck from '../assets/truck-icon.png'
import returns from '../assets/return-icon.png'
import bag from '../assets/bag-icon.png'

// #87857D
// Lorem ipsum dolor sit amet consectetur. Dui adipiscing aenean enim arcu sollicitudin ac nisi nec quis.
// Fast & Free Shipping
// Easy to Shop #666766
// 24/7 Support
// Hassle Free Returns
// #CBD5D1
const ServicesCard = ({cols = 'grid-cols-4'}) => {
  const servicesData =[
    {id:1,
      img: truck,
      title: 'Fast & Free Shipping',
      description: 'Lorem ipsum dolor sit amet consectetur. Dui adipiscing aenean enim arcu sollicitudin ac nisi nec quis.',
    },
    {id:2,
      img: bag,
      title: 'Easy to Shop',
      description: 'Lorem ipsum dolor sit amet consectetur. Dui adipiscing aenean enim arcu sollicitudin ac nisi nec quis.',
    },
    {id:3,
      img: support,
      title: '24/7 Support',
      description: 'Lorem ipsum dolor sit amet consectetur. Dui adipiscing aenean enim arcu sollicitudin ac nisi nec quis.',
    },
    {id:4,
      img: returns,
      title: 'Hassle Free Returns',
      description: 'Lorem ipsum dolor sit amet consectetur. Dui adipiscing aenean enim arcu sollicitudin ac nisi nec quis.',

    }
  ]
  return (
    <div className={`grid ${cols} gap-6 py-20 w-[80%] mx-auto`}>
      {servicesData.map((services) => (
        <div key={services.id}>
          <div className='bg-[#CBD5D1] rounded-full w-[36.1px] h-[36.1px] relative'> 
          <img className='h-11.5 w-11.5 absolute -top-2 -left-4' src={services.img} alt={services.title}  />
          </div>
          <h3 className='text-[#666766] font-medium mt-4'>{services.title}</h3>
          <p className='text-[#87857D] mt-2 font-medium font-inter'>{services.description}</p>
        </div>
      ))}
    </div>
  )
}

export default ServicesCard
