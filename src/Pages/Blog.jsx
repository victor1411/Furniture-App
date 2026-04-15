import React from 'react'
import { BlogContent } from '../Constant/BlogContent'
import BlogCard from '../Component/BlogCard'
import Testimonials from '../Component/Testimonials'

const Blog = () => {
  return (
    <div className='bg-[#EFF2F1] '>
      <div className='grid grid-cols-3 '>
        {BlogContent.map((blog) => (
          <BlogCard key={blog.id} blog={blog} />
        ))}
      </div>
      <Testimonials />
    </div>
  )
}

export default Blog