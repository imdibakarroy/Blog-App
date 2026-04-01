import React from 'react'
import {Link} from 'react-router-dom';
import { assets } from '../assets/assets';

function Footer() {
  return (
    <>
    <div className='flex flex-col py-12 md:flex-row items-center justify-between'>
      {/*First Div */}
      <div className='w-full items-center flex flex-col justify-center px-2 sm:w-1/3 gap-2'>
        <h1 className='text-xl font-bold text-gray-700'>About</h1>
        <p>We share insightful, simple, and engaging content across topics, helping readers learn, grow, and stay updated with trends while enjoying meaningful and easy-to-understand articles.</p>
        <h4 className='text-lg font-normal'>Email: dibakarroy2004@gmail.com</h4>
        <h4 className='text-lg font-normal'>Phone: 9064012345</h4>
      </div>
     
      {/*Second Div */}
      <div>
        <h1 className='text-xl font-bold text-gray-700 mb-5'>Quick Links</h1>
        <ul className='flex flex-col gap-2'>
          <Link className='cursor-pointer hover:text-black text-gray-700' to="/">Home</Link>
          <Link className='cursor-pointer hover:text-black text-gray-700' to="/blogs">Blogs</Link>
          <Link className='cursor-pointer hover:text-black text-gray-700' to="/about">About</Link>
          <Link className='cursor-pointer hover:text-black text-gray-700' to="/contact">Contact</Link>
        </ul>
      </div>
      {/*Third Div */}
      <div>
        <h1 className='text-xl font-bold text-gray-700 mb-5'>Categories</h1>
        <ul className='flex flex-col gap-2'>
          <Link className='cursor-pointer hover:text-black text-gray-700' >Our Mission</Link>
          <Link className='cursor-pointer hover:text-black text-gray-700'>What We Cover</Link>
          <Link className='cursor-pointer hover:text-black text-gray-700' >Our Team</Link>
          <Link className='cursor-pointer hover:text-black text-gray-700'>Follow Us</Link>
        </ul>
      </div>
    </div>
    <hr className='h-0.5 text-gray-600 bg-gray-700 w-full'/>
    <div className='flex flex-col sm:flex-row justify-between items-center my-8'>
      <div className='flex gap-2 items-center justify-center'>
        <img src={assets.logo} alt="" />
        <p>Byte <span className='font-bold text-xl'>Blog</span></p>
      </div>
      <ul className='flex flex-col sm:flex-row items-center my-3 gap-3'>
        <li>Privacy Policy</li>
        <li>Terms & Conditions</li>
        <li>copyright @2026. All rights reserved.</li>
      </ul>
    </div>
    </>
  )
}

export default Footer
