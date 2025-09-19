import React from 'react'
import { Link } from 'react-router-dom'
import { useLocation } from 'react-router-dom'

const Navbar = () => {
  const location = useLocation()
  return (
    <>
      <nav>
        <ul className='flex items-center font-semibold gap-4 md:gap-12 text-lg md:text-xl capitalize md:uppercase '>
          <Link to='/'><li className={`${location.pathname === '/' ? 'text-blue-400':'hover:text-red-500'}`}>Home</li></Link>
          <Link to='/bag'><li className={`${location.pathname === '/bag' ? 'text-blue-400':'hover:text-red-500'}`}>Bag</li></Link>
          <Link to='/sneakers'><li className={`${location.pathname === '/sneakers' ? 'text-blue-400':'hover:text-red-500'}`}>Sneakers</li></Link>
          <Link to='/belt'><li className={`${location.pathname === '/belt' ? 'text-blue-400':'hover:text-red-500'}`}>Belt</li></Link>
          <Link to='/contact'><li className={`${location.pathname === '/contact' ? 'text-blue-400':'hover:text-red-500'}`}>Contact</li></Link>
        </ul>
      </nav>
    </>
  )
}

export default Navbar
