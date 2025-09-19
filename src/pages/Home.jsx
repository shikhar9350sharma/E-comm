import React from 'react'
import ProductCard from '../components/ProductCard'

const Home = () => {
  const items = [
    {
      "thumbnail": "shoe-1.png",
      "title": "Nike Air max 270 react ENG",
      "originalPrice": "$534,33",
      "discountPrice": "$299,43",
      "discountPercent": "24% off"

    },
    {
      "thumbnail": "bag.png",
      "title": "Nike Air max 270 react ENG",
      "originalPrice": "$534,33",
      "discountPrice": "$299,43",
      "discountPercent": "24% off"

    },
    {
      "thumbnail": "bag-1.png",
      "title": "Nike Air max 270 react ENG",
      "originalPrice": "$534,33",
      "discountPrice": "$299,43",
      "discountPercent": "24% off"

    },
    {
      "thumbnail": "shoe-2.png",
      "title": "Nike Air max 270 react ENG",
      "originalPrice": "$534,33",
      "discountPrice": "$299,43",
      "discountPercent": "24% off"

    },
    {
      "thumbnail": "shoe-3.png",
      "title": "Nike Air max 270 react ENG",
      "originalPrice": "$534,33",
      "discountPrice": "$299,43",
      "discountPercent": "24% off"

    },
    {
      "thumbnail": "shoe-4.png",
      "title": "Nike Air max 270 react ENG",
      "originalPrice": "$534,33",
      "discountPrice": "$299,43",
      "discountPercent": "24% off"

    },
  ]
  return (
    <>
      <div className='flex items-center flex-wrap gap-4 mx-auto'>
        {items.map((products, index) => (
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

export default Home
