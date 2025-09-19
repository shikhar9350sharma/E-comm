import React from 'react'

const Banner = () => {
    return (
        <>
            <section className=''>
                <div className="banner flex  w-full h-32 md:h-72 bg-[#51c6f5]">
                    <div className='w-1/2 flex flex-col justify-center px-4  md:px-10'>
                        <div className='text-white'>
                            <h1 className=' text-sm md:text-5xl capitalize font-semibold'>Addidas men running sneakers</h1>
                            <h2 className='text-xs md:text-lg'>Performance and design. Taken right to the edge.</h2>
                            <button className=' text-xs md:text-sm uppercase underline font-semibold'>Shop now</button>
                        </div>
                    </div>
                    <div className='w-1/2 px-4  md:px-10 flex justify-center'>
                        <img className='w-36 h-36 md:w-80  md:h-80 object-contain' src="shoes.png" alt="img" />
                    </div>
                </div>
            </section>
        </>
    )
}

export default Banner
