import React from 'react'
import { useState, useEffect } from 'react';

const Sidebar = () => {

  const HotDeals = [
    { brand: "Nike", count: 2 },
    { brand: "Airmax", count: 48 },
    { brand: "Nike", count: 14 },
    { brand: "Adidas", count: 15 },
    { brand: "Vans", count: 23 },
    { brand: "All Stars", count: 1 },
    { brand: "Addidas", count: 95 }
  ];
  const Brands = [
    { branding: "Nike", counting: 99 },
    { branding: "Nike", counting: 99 },
    { branding: "Adidas", counting: 99 },
    { branding: "Seimens", counting: 99 }
  ];
  const [minPrice, setMinPrice] = useState(13.99);
  const [maxPrice, setMaxPrice] = useState(25.99);
  const minLimit = 0;
  const maxLimit = 100;

  const [isSidebarOpen, setIsSidebarOpen] = useState(false)
  const toggleSidebar = () => {
    setIsSidebarOpen(!isSidebarOpen)
  }

  return (
    <>
      {/* h-[calc(100vh-44px)]  */}
      <div className={` hidden md:flex transition-all duration-300 ${isSidebarOpen ? 'w-80 px-4 py-2 h-[calc(100vh-44px)] scrollbar-hidden overflow-y-auto flex flex-col gap-2' : 'w-24 px-4 py-2 h-[calc(100vh-44px)] flex flex-col items-center gap-2'} `}>
        <div className='flex items-center justify-between mb-2' >
          {/* Hamburger  */}
          <div className='flex items-center gap-2'>
            <button onClick={toggleSidebar}>
              <img loading='eager' className={` ${isSidebarOpen ? 'w-6 h-6' : ' w-10 h-10 '}`}  src="Hamburger.svg" alt="img" />
            </button>
            <span className={`capitalize font-medium text-lg ${isSidebarOpen ? 'inline-block' : 'hidden'} `}>filter</span>
          </div>
          <button onClick={toggleSidebar} className={`${isSidebarOpen ? 'inline-block' : 'hidden'} `}>
            <img loading='eager' className='w-6 h-6' src="arrow.svg" alt="img" />
          </button>
        </div>
        <div className={` ${isSidebarOpen ? '' : 'h-full flex flex-col items-center justify-evenly gap-2'} `}>
          {/* HotDeals */}
          <div className={` ${isSidebarOpen ? 'bg-gray-100 h-auto w-full rounded-lg p-2 py-4 my-2': 'bg-gray-100 flex items-center justify-center p-2 rounded-lg'}`}>
            <div className='flex items-center gap-2'>
              <img loading='lazy' className={` ${isSidebarOpen ? 'w-6 h-6' : ' w-10 h-10 '}`}  src="hotdeals.png" alt="img" />
              <div className={`capitalize font-semibold text-lg ${isSidebarOpen ? 'inline-block' : 'hidden'} `}>Hot deals</div>
            </div>
            {HotDeals.map((deals, index) => (
              <div key={index} className={`mt-1 font-medium border-2 border-transparent hover:border-blue-500 hover:text-blue-600 rounded-lg flex items-center justify-between p-2 ${isSidebarOpen ? 'inline-block' : 'hidden'} `}>
                <div >{deals.brand}</div>
                <div className= 'text-gray-600'>{deals.count}</div>
              </div>
            ))}
          </div>
          {/* prices  */}
          <div className={`${isSidebarOpen ? 'bg-gray-100 h-auto w-full rounded-lg p-2 py-4 my-2': 'bg-gray-100 flex items-center justify-center  p-2 rounded-lg'}`}>
            <div className='flex items-center gap-2 '>
              <img loading='lazy' className={` ${isSidebarOpen ? 'w-6 h-6 mb-4' : ' w-10 h-10 '}`}  src="prices.png" alt="img" />
              <div className={`uppercase font-semibold text-lg ${isSidebarOpen ? 'inline-block mb-4' : 'hidden'} `}>Prices</div>
            </div>
            <div className={`flex items-center justify-between ${isSidebarOpen ? 'inline-block' : 'hidden'} `}>
              <span>Ranger:</span>
              <span className='text-gray-600'>${minPrice} - ${maxPrice}</span>
            </div>
            <input className={`w-full ${isSidebarOpen ? 'inline-block' : 'hidden'} `}
              type="range"
              min={minLimit}
              max={maxLimit}
              value={maxPrice}
              onChange={(e) => setMaxPrice(Number(e.target.value))}
            />
          </div>
          {/* color  */}
          <div className={`${isSidebarOpen ? 'bg-gray-100 h-auto w-full rounded-lg p-2 py-4 my-2': 'bg-gray-100 flex items-center justify-center p-2 rounded-lg'}`}>
            <div className='flex items-center gap-2 '>
              <img loading='lazy' className={` ${isSidebarOpen ? 'w-6 h-6 mb-4' : ' w-10 h-10 '}`}  src="colors.png" alt="img" />
              <div className={`uppercase font-semibold text-lg ${isSidebarOpen ? 'inline-block mb-4' : 'hidden'}  `}>Colors</div>
            </div>
            <div className={`flex items-center ${isSidebarOpen ? 'inline-block' : 'hidden'} `}>
              <div className='flex items-center gap-2'>
                <div className='rounded-full border border-blue-500 p-1'>
                  <div className='bg-blue-500 w-4 h-4 rounded-full '></div>
                </div>
                <div className='rounded-full border border-red-500 p-1'>
                  <div className='bg-red-500 w-4 h-4 rounded-full '></div>
                </div>
                <div className='rounded-full border border-black p-1'>
                  <div className='bg-black w-4 h-4 rounded-full '></div>
                </div>
                <div className='rounded-full border border-yellow-500 p-1'>
                  <div className='bg-yellow-500 w-4 h-4 rounded-full '></div>
                </div>
                <div className='rounded-full border border-pink-500 p-1'>
                  <div className='bg-pink-500 w-4 h-4 rounded-full '></div>
                </div>
                <div className='rounded-full border border-gray-500 p-1'>
                  <div className='bg-gray-500 w-4 h-4 rounded-full '></div>
                </div>
              </div>
            </div>
          </div>
          {/* brand  */}
          <div className={`${isSidebarOpen ? 'bg-gray-100 h-auto w-full rounded-lg p-2 py-4 my-2': 'bg-gray-100 flex items-center justify-center p-2 rounded-lg'}`}>
            <div className='flex items-center gap-2 '>
              <img loading='lazy' className={` ${isSidebarOpen ? 'w-6 h-6' : ' w-10 h-10 '}`}  src="brand.png" alt="img" />
              <div className={`uppercase font-semibold text-lg ${isSidebarOpen ? 'inline-block' : 'hidden'} `}>Brand</div>
            </div>
            {Brands.map((dealing, index) => (
              <div key={index} className={`mt-1 font-medium border-2 border-transparent hover:border-blue-500 hover:text-blue-600 rounded-lg flex items-center justify-between p-2 ${isSidebarOpen ? 'inline-block' : 'hidden'} `}>
                <div >{dealing.branding}</div>
                <div className='text-gray-600'>{dealing.counting}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  )
}

export default Sidebar
