import React, { useState } from 'react';
const Bar = () => {
  return (
    <section className='bg-gray-100 text-xs md:text-sm w-full h-10 flex items-center md:h-16 gap-2 px-1 md:gap-4 md:px-4'>
      <div>13 items</div>
      <div className='flex items-center gap-2'>
        <span>Sort by</span>
        <select className='text-xs md:text-sm text-gray-500 border border-gray-500 rounded-lg p-0 md:p-[2px]' >
          <option value="">Select</option>
          <option value="name-asc">Name (A-Z)</option>
          <option value="name-desc">Name (Z-A)</option>
          <option value="price-low">Price (Low to High)</option>
          <option value="price-high">Price (High to Low)</option>
          <option value="popularity-high">Popularity (High to Low)</option>
          <option value="popularity-low">Popularity (Low to High)</option>
        </select>
      </div>
      <div className='flex items-center gap-2'>
        <span>Show</span>
        <select className='text-gray-500 border border-gray-500 rounded-lg p-0 md:p-[2px]' >
          <option value="">12</option>
          <option value="eight">8</option>
          <option value="six">6</option>
        </select>
      </div>
    </section>
  );
};

export default Bar;
