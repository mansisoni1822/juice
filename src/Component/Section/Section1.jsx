import React from 'react'
import Navbar from './Navbar'
import First from './First'
import Second from './Second'
import Images from './Images'
import Third from './Third'

const images = [
  { image:'https://images.unsplash.com/photo-1563729784474-d77dbb933a9e' },
  { image:'https://images.unsplash.com/photo-1512621776951-a57141f2eefd' },
  { image:'https://images.unsplash.com/photo-1504674900247-0877df9cc836' },
  // { image:'https://images.unsplash.com/photo-1598511750894-e58df44d0b4f' },
  { image:'https://images.unsplash.com/photo-1600891964599-f61ba0e24092' },
  { image:'https://images.unsplash.com/photo-1506084868230-bb9d95c24759' },
  { image:'https://images.unsplash.com/photo-1482049016688-2d3e1b311543' },
  { image:'https://images.unsplash.com/photo-1490645935967-10de6ba17061' }

]

const Section1 = (props) => {
  return (
    <div>
      <Navbar/>
      <First/>
      <Second/>
      
      <div className='flex justify-center items-center gap-15 mt-3 mb-0 p-0'>
    {images.map((item, index) => (
      <Images key={index} image={item.image}/>
    ))}
  
  </div>
  <div className='flex'>
   <h1 className='font-bold text-xl ml-35'>Cake</h1>
   <h1 className='font-bold text-xl ml-40'>Fruite</h1>
   <h1 className='font-bold text-xl ml-35'>wefer</h1>
   <h1 className='font-bold text-xl ml-38'>cofee</h1>
   <h1 className='font-bold text-xl ml-35'>Burger</h1>
   <h1 className='font-bold text-xl ml-38'>Cake</h1>
   <h1 className='font-bold text-xl ml-38'>Salad</h1>
   </div>
   
  <Third images={[
  "https://i.pinimg.com/736x/30/c3/2e/30c32e4bbf2b95cf9e1bc0deb418e970.jpg",
  "https://i.pinimg.com/1200x/cc/20/90/cc209060f63bf1ec81c68a3769e83e69.jpg",
  "https://i.pinimg.com/736x/eb/e7/0d/ebe70d678d3e21727c4ee4ef2d1caf0f.jpg",
  "https://i.pinimg.com/1200x/f2/a6/a7/f2a6a75f2495aa1c736a288ec95e2175.jpg"
]}/>
  </div>

  
  )
}

export default Section1
