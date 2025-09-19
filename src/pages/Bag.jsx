import React from 'react'
import ProductCard from '../components/ProductCard'

const Bag = () => {
  const bags = [
    
    {
      "thumbnail": "bag.png",
      "title": "Nike 270 react",
      "originalPrice": "$534,33",
      "discountPrice": "$299,43",
      "discountPercent": "24% off"
      
    },
    {
      "thumbnail": "bag-1.png",
      "title": "Nike 270 react",
      "originalPrice": "$534,33",
      "discountPrice": "$299,43",
      "discountPercent": "24% off"
      
    },
    {
      "thumbnail": "bag-2.png",
      "title": "Nike 270 react",
      "originalPrice": "$534,33",
      "discountPrice": "$299,43",
      "discountPercent": "24% off"
      
    },
    {
      "thumbnail": "bag-3.png",
      "title": "Nike 270 react",
      "originalPrice": "$534,33",
      "discountPrice": "$299,43",
      "discountPercent": "24% off"
      
    },
    
  ]
  return (
    <>
      <div className='flex items-center flex-wrap gap-4 mx-auto'>
        {bags.map((products, index)=>(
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

export default Bag
