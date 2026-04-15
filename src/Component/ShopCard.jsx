import React, { useContext } from 'react'
import { ShopContent } from '../Constant/ShopContent'
import { Link } from 'react-router-dom'
import { CartContext } from '../Context/CartContext'

const ShopCard = (props) => {

    const {image,name,price} = props.item
    const cartCtx = useContext(CartContext)

    const handleAddToCart = () => {
        cartCtx.addToCart(props.item)
    }

  return (
    <div className='rounded-xl p-4 flex flex-col items-center text-center gap-3'>
        <Link to={'/cart'}>
          <img onClick={handleAddToCart} className='w-60 h-60 object-cover rounded-lg' src={image} alt={name} />
        </Link>
        <h2 className='text-lg font-semibold'>{name}</h2>
        <span className='text-[#35322F] font-medium'>${price.toFixed(2)}</span>
        {/* <button
            onClick={handleAddToCart}
            className='bg-[#2F2F2F] text-white px-4 py-2 rounded-full hover:bg-[#666766] transition-colors'
        >
            Add to Cart
        </button> */}
    </div>
//     <div className='bg-[#EFF2F1] '>
//     <div className='grid grid-cols-4 gap-6 p-10 w-[90%] mx-auto'>
//         {ShopContent.map((item) =>(
//             <div key={item.id}>
//                 <img className='w-[290px] h-[290px]' src={item.image} alt={item.name} />
//                 <p>{item.name}</p>
//                 <span>${item.price}</span>
//             </div>
//         ))}
//     </div>
//     </div>
  )
}

export default ShopCard