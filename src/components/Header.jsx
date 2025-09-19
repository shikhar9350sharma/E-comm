import React from 'react'
import Navbar from './Navbar'

const Header = () => {
  return (
    <>
        <header className='h-11 w-full flex items-center justify-between px-4 border-b-2 border-gray-200'>
            <div className='flex items-center gap-2'>
                <img loading='eager' src="Icon.svg" className='w-10 h-10' alt="img" />
                <span className='font-bold text-lg'>E-comm</span>
            </div>
            <div className='hidden md:inline-block'>
              <Navbar/>
            </div>
            <div className='flex items-center gap-2 '>
              <img loading='eager' className='w-6 h-6' src="cart.svg" alt="img" />
              <span className='hidden md:inline-block'>Items</span>
              <span className='text-gray-400'>$0.00</span>
            </div>
        </header>
    </>
  )
}

export default Header
