import React, { useState, useContext } from 'react'
import login_icon from '../assets/User Icon.png'
import cart_icon from '../assets/Cart Icon.png'
import chair_img from '../assets/Image 1.png'
import small_circles from '../assets/Small Circles.png'
import { Link } from 'react-router-dom'
import { CartContext } from '../Context/CartContext'

const Navbar = () => {

    const [active, setActive] = useState('home')
    const cartCtx = useContext(CartContext)
    const totalItems = cartCtx.cartItems.reduce((total, item) => total + item.quantity, 0)

  return (
    <div className='bg-[#385D50] text-white '>
        <div className='flex justify-between items-center w-full px-34.5 py-6.75 '>
            <h2 className='text-4xl'>fumn.</h2>
        <ul className='flex text-xl gap-12.5'>
            <li onClick={() => {setActive('home')}} className='flex flex-col'><Link to='/'>Home</Link>{active === 'home' ? <div className='h-1 bg-[#F9BF29] w-full'/>: <></>}</li>           
            <li onClick={() => {setActive('shop')}} className='flex flex-col'><Link to='/shop'>Shop</Link>{active === 'shop' ? <div className='h-1 bg-[#F9BF29] w-full'/>: <></>}</li>           
            <li onClick={() => {setActive('about')}}  className='flex flex-col'><Link to='/about'> About Us</Link>{active === 'about' ? <div className='h-1 bg-[#F9BF29] w-full'/>: <></>}</li>
            <li onClick={() => {setActive('services')}}  className='flex flex-col'><Link to='/services'>Services</Link>{active === 'services' ? <div className='h-1 bg-[#F9BF29] w-full'/>: <></>}</li>
            <li onClick={() => {setActive('blog')}}  className='flex flex-col'><Link to='/blog'> Blog</Link>{active === 'blog' ? <div className='h-1 bg-[#F9BF29] w-full'/>: <></>}</li>
            <li onClick={() => {setActive ('contact')}}  className='flex flex-col'><Link to='/contact'> Contact Us</Link>{active === 'contact' ? <div className='h-1 bg-[#F9BF29] w-full'/>: <></>}</li>
        </ul>
        <div className='flex gap-5 relative'>
            <Link><img className='h-8 w-8 cursor-pointer' src={login_icon} alt="Login" /></Link>
            <Link to='/cart' className='relative'>
                <img className='h-8 w-8 cursor-pointer' src={cart_icon} alt="Cart" />
                {totalItems > 0 && (
                    <span className='absolute -top-2 -right-2 bg-[#F9BF29] text-black rounded-full w-5 h-5 flex items-center justify-center text-xs font-bold'>
                        {totalItems}
                    </span>
                )}
            </Link>
        </div>
        </div>
        <div className='flex px-34.5 py-18.25 relative min-h-175'>
        <div className='flex flex-col justify-center flex-1 gap-6'>
            <h1 className='text-6xl font-bold '>Modern Interior Design Studio</h1>
            <p className='text-[#94A7A0] font-medium'>Lorem ipsum dolor sit amet consectetur. Magnis viverra dignissim <br /> sagittis morbi vel elementum imperdiet commodo.</p>
            <div className='flex gap-4'>
                <button className='px-6 py-3 bg-[#F9BF29] text-black rounded-full cursor-pointer'>Shop Now</button>
                <button className='px-6 py-3 border border-white rounded-full cursor-pointer'>Explore</button>
            </div>
        </div>
        <div className='relative flex-1' style={{perspective: '1000px'}}>
            <img className='h-61.5 w-70 absolute -right-8.75 top-7.5' src={small_circles} alt="" />
            <img className='h-155 w-216 absolute left-12.5 top-0 z-10' src={chair_img} alt="" style={{transform: 'translateZ(100px)'}} />
        </div>
        </div>
    </div>
  )
}

export default Navbar