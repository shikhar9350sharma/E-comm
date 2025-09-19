import React from 'react'
import { Outlet } from 'react-router-dom'
import Header from './Header'
import Sidebar from './Sidebar'
import Footer from './Footer'
import Bar from './Bar'
import Banner from './Banner'
import Navbar from './Navbar'

const Layout = () => {
  return (
    <>
      <Header/>
      <div className='flex'>
        <Sidebar/>
        <main className='scrollbar-hidden px-4 py-2 w-full h-[calc(100vh-44px)] overflow-y-auto space-y-4'>
          <Banner/>
          <div className='flex items-center justify-center md:hidden'>
            <Navbar/>
          </div>
          <Bar/>
          <Outlet/>
        </main>
      </div>
      <Footer/>
    </>
  )
}

export default Layout
