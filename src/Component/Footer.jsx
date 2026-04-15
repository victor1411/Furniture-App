import React from 'react'
import chair_img from '../assets/Image-12 2.png'
import email_icon from '../assets/Email Icon 1.png'
import send_icon from '../assets/Enter Button.png'
import facebook_icon from '../assets/Frame 21.png'
import linkin_icon from '../assets/Frame 22.png'
import instagram_icon from '../assets/Frame 23.png'
import twitter_icon from '../assets/Frame 24.png'

const Footer = () => {
  return (
    <div className='bg-white'>
      <div className='flex justify-between items-center  py-10 '>
      <div className='flex flex-col  gap-4 px-34.5'>
        <div className='flex  items-center gap-2'>
        <img className='h-6' src={email_icon} alt="Email" />
        <p className='font-medium text-[#3B5D50]'>Subscribe to Newsletter</p>
      </div>
      <div className='flex  mt-5 gap-4'>
        <input className='w-66.5 h-13.75 p-4 border rounded-2xl' type="name" placeholder='Enter Your Name' />
        <input  className='w-66.5 h-13.75 p-4 border rounded-2xl' type="email" placeholder='Enter Your Name' />
        <img className='h-14 w-22' src={send_icon} alt='Send' />
      </div>
      </div>
        <div className='mr-24 relative -top-25'>
        <img className='h-91.5 w-105.75' src={chair_img} alt="" />
      </div>
      </div>
      <div className='flex justify-between w-full  px-34.5'>
      <div className='flex flex-col'>
        <h2 className='text-4xl text-[#3B5D50] font-bold'>fumn.</h2>
        <p className=' w-99.75 h-48 mt-4 text-[#87857D] font-medium'>Lorem ipsum dolor sit amet consectetur. Mi nullam amet amet nec aliquam ut amet metus lorem. Ut mauris tempor tellus fames semper bibendum nam. Pharetra imperdiet adipiscing mauris turpis nam lectus et mi. Tellus vulputate massa mauris nibh elementum nisl enim.</p>
      </div>
          <ul className='text-[#ABADB0] flex flex-col mt-13 gap-4 cursor-pointer'>
            <li>About Us</li>
            <li>Services</li>
            <li>BLog</li>
            <li> Contact US</li>
          </ul>
          <ul className='text-[#ABADB0] flex flex-col mt-13 gap-4 cursor-pointer'>
            <li>Support </li>
            <li>Knowledge Base</li>
            <li>Live Chat</li>
          </ul>
          <ul className='text-[#ABADB0] flex flex-col mt-13 gap-4 cursor-pointer'>
            <li>Jobs</li>
            <li>Our Team</li>
            <li>Leadership</li>
            <li>Privacy Policy</li>
          </ul>
          <ul className='text-[#ABADB0] flex flex-col mt-13 gap-4 cursor-pointer'>
            <li>Nordic Chair</li>
            <li>kruzo Aero Chair</li>
            <li>Engonomic Chair</li>
          </ul>
      </div>
      <div className='flex h-11 w-11 gap-4 cursor-pointer ml-34.5'>
        <img src={facebook_icon} alt="" />
        <img src={linkin_icon} alt="" />
        <img src={instagram_icon} alt="" />
        <img src={twitter_icon} alt="" />
      </div>
        <div className='w-[85%] mx-auto bg-[#E5EBEB] border-sm h-1 mt-15 ' />

      <div className='text-[#7F7D7C] font-medium flex px-34.5 mt-10 justify-between '>
        <p>All Rights Reseverd -- Designed with love by Designer.com</p>
        <p><span className='mr-6'>Terms & Conditions</span><span>Privacy Policy</span></p>
      </div>
    </div>
  )
}

export default Footer