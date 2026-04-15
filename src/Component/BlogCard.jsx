import React from 'react'


const BlogCard = ({ blog }) => {
    const formatDescription = (text) => {
        const parts = text.split(/(by|on)/g);
        return parts.map((part, index) => {
            const isLightWord = part === 'by' || part === 'on';
            return (
            <span 
            key={index}
            className={isLightWord ? 'font-normal opacity-70' : 'font-semibold'}
        >
            {part}
            </span>
        );
    });
};

  return (
    <div className='w-[90%] mx-auto items-center mt-20  '>
        <img  className='w-99 h-68.5 ' src={blog.image} alt={blog.title} />
        <h3>{blog.title}</h3>
        <p>{formatDescription(blog.description)}</p>
    </div>
  )
}

export default BlogCard