import React from 'react'

const ProductCard = ({thumbnail, title ,originalPrice, discountPrice, discountPercent }) => {
  return (
    <>
        <div className='hover:scale-105 transition-all duration-100 hover:cursor-pointer h-60 w-[155px] md:h-96 md:w-72 border border-gray-100  rounded-lg flex flex-col'>
            <div className='w-full h-40 md:h-48  bg-gray-100 rounded-t-lg p-2'>
                <img loading='lazy' className='w-full h-full object-contain' src={thumbnail} alt="img" />
            </div>
            <div className='flex flex-col items-center gap-1 md:gap-2 mx-2 my-1 md:mx-4 md:my-2 h-full '>
                <div className='capitalize text-center text-sm md:text-xl text-blue-950  font-semibold md:font-bold'>{title}</div>
                <div><img loading='lazy' src="rate.png" alt="img" /></div>
                <div className='flex flex-wrap justify-center text-xs md:text-base items-center gap-1 md:gap-2'>
                    <span className='text-blue-400 font-bold '>{discountPrice}</span>
                    <span className='text-gray-400 line-through font-bold '>{originalPrice}</span>
                    <span className='text-red-500 font-bold '>{discountPercent}</span>
                </div>
            </div>
        </div>
    </>
  )
}

export default ProductCard
