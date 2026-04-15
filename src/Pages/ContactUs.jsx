import React from 'react'
import message_icon from  '../assets/Frame 3.png'
import phone_icon from '../assets/Frame 4.png'
import location_icon from '../assets/Frame 5.png'


const ContactUs = () => {
  return (
    <div className='flex flex-col bg-[#EFF2F1] items-center py-20'>
      <div className=' flex gap-20'>
        <div className='flex gap-4 items-center'>
        <img className='h-14 w-14' src={location_icon} alt="" />
        <p className='text-[#6A6A6A] font-medium'>River Swat, Parkistan</p>
        </div>
        <div className='flex  items-center gap-4'>
        <img className='h-14 w-14' src={message_icon} alt="" />
        <p className='text-[#6A6A6A] font-medium'>info@youremail.com</p>
        </div>
        <div className='flex  items-center gap-4'>
        <img className='h-14 w-14' src={phone_icon} alt="" />
        <p className='text-[#6A6A6A] font-medium'>+92 123 4567 890</p>
        </div>
      </div>
      <div className='flex flex-col self-start py-30 w-[42%] mx-auto'>
        <div className='flex'>
          <div className='flex flex-col gap-4 w-99 h-13.5'>
            <label className='font-medium p-2' htmlFor="firstName">First Name</label>
            <input className='bg-[#FFFFFF] p-2 border rounded-xl' id='firstName' type="text" />
          </div>
          <div className='flex flex-col gap-4 w-99 h-13.5 ml-8'>
            <label className='font-medium p-2' htmlFor="lastName">Last Name</label>
            <input className='bg-[#FFFFFF] border rounded-xl p-2' id='lastName' type="text" />
          </div>
        </div>
        <div className='flex flex-col gap-4 mt-20'>
          <label className='font-medium p-2' htmlFor="emailAddress">EmailAddress</label>
          <input className='bg-[#FFFFFF] border rounded-xl p-2' id='emailAddress' type="email" />
        </div>
        <div className='flex flex-col gap-4 mt-10 '>
          <label className='font-medium p-2' htmlFor="message">Message</label>
          <textarea className='bg-[#FFFFFF] border rounded-xl p-2 h-50.5' id='emailAddress'></textarea>
        </div>
        <button className='bg-[#2F2F2F] text-white font-medium p-3 mt-15 self-start rounded-full w-49.25 h-14 cursor-pointer'>Send Message</button>
      </div>
    </div>
  )
}

export default ContactUs