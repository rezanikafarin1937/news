import React from 'react';
import Link from 'next/link';
const Navbar = () => {
  return (
    <div className='shadow p-4'>
      <Link href="/" className='mr-4'>Home</Link>
      <Link href="/blogs" className='mr-4'>Blogs</Link>
      <Link href="/create-blog" className='mr-4'>CreateBlog</Link>
    </div>
  )
}

export default Navbar
