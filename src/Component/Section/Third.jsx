import React from 'react'
const Third = ({ images }) => {
  return (
    <div>
      <h1 className="text-2xl font-bold mt-10 ml-30 mb-10">Featured Product</h1>
      <div className="flex gap-5 ml-30">
        {images.map((src, index) => (
          <img key={index} className="h-75 w-75 object-cover" src={src} />
        ))}
      </div>
    </div>
  )
}

export default Third