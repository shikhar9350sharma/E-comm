import React from 'react'
import ProductCard from '../components/ProductCard'

const Sneaker = () => {
  const sneakers= [
    {
      "thumbnail": "shoe-1.png",
      "title": "Nike 270 react",
      "originalPrice": "$534,33",
      "discountPrice": "$299,43",
      "discountPercent": "24% off"
      
    },
    {
      "thumbnail": "shoe-2.png",
      "title": "Nike 270 react",
      "originalPrice": "$534,33",
      "discountPrice": "$299,43",
      "discountPercent": "24% off"
      
    },
    {
      "thumbnail": "shoe-3.png",
      "title": "Nike 270 react",
      "originalPrice": "$534,33",
      "discountPrice": "$299,43",
      "discountPercent": "24% off"
      
    },
    {
      "thumbnail": "shoe-4.png",
      "title": "Nike 270 react",
      "originalPrice": "$534,33",
      "discountPrice": "$299,43",
      "discountPercent": "24% off"
      
    },
    {
      "thumbnail": "shoe-5.png",
      "title": "Nike 270 react",
      "originalPrice": "$534,33",
      "discountPrice": "$299,43",
      "discountPercent": "24% off"
      
    },
    {
      "thumbnail": "shoe-6.png",
      "title": "Nike 270 react",
      "originalPrice": "$534,33",
      "discountPrice": "$299,43",
      "discountPercent": "24% off"
      
    },
  ]
  return (
    <>
      <div className='flex items-center flex-wrap gap-4 mx-auto'>
        {sneakers.map((products, index)=>(
          <ProductCard
            key={index}
            thumbnail={products.thumbnail}
            title={products.title}
            originalPrice={products.originalPrice}
            discountPercent={products.discountPercent}
            discountPrice={products.discountPrice}
          />
        ))}
      </div>
      <section className=''>
        <div className="banner  w-full h-32 md:h-72  relative">
          <img className='w-full h-full object-cover' src="banner.png" alt="img" />
          <div className='flex flex-col gap-2 md:gap-3 absolute left-5 top-4  md:left-10 md:top-20 text-white '>
            <h2 className='text-xl md:text-6xl font-semibold' >Recommended <br/> Products</h2>
            <h2 className='text-sm md:text-lg font-medium'>We recommend the best for you</h2>
          </div>
        </div>
      </section>
      <div className='flex items-center flex-wrap gap-4 mx-auto'>
        {sneakers.map((products, index)=>(
          <ProductCard
            key={index}
            thumbnail={products.thumbnail}
            title={products.title}
            originalPrice={products.originalPrice}
            discountPercent={products.discountPercent}
            discountPrice={products.discountPrice}
          />
        ))}
      </div>
    </>
  )
}

export default Sneaker
