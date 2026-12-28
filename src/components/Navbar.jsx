import logo from '../assets/logo.png'
import React from 'react'

const Navbar = () => {
  return (
  <nav className='h-20 w-full px-8 flex items-center justify-between border-b border-[#2b2039]'>
       <img
        src={logo}
        alt="MixLy"
        className="h-12 w-auto object-contain"
      />
        <div className="absolute left-1/2 -translate-x-1/2 border  border-[#382b49]  rounded-full px-7 py-2 text-sm text-white">
           ✦ Powered by AI
        </div>
        <div className='flex items-center gap-3'>
          <button className='border border-[#382b49] rounded-full px-5 py-3 text-sm font-semibold hover:bg-[#281a3d] transition'>
            sign in
          </button>
          <button className='bg-white text-[#170d25] rounded-full px-5 py-3 text-sm font-semibold hover:bg-gray-200 transition'>
            Sign up
          </button>

        </div>
  </nav>
  )
}

export default Navbar