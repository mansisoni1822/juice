import React from 'react'

const First = () => {
  return (
    <div className='h-100 w-full  flex'>
        <div className='h-100 w-230 relative'>
            <img className="h-105 w-230 object-fit-cover rounded-4xl" src="https://media.istockphoto.com/id/2216659305/photo/iced-mango-matcha-latte-in-glass-on-the-table.webp?s=1024x1024&w=is&k=20&c=v-0ArCtVYaWUTAV5g-hWpkOmco-2U7DS2K7JbEXcduQ=" alt="" />
            <h1 className='font-bold text-4xl absolute top-20 left-30'>Fresh Mango<br></br>Juice Just Fruit</h1>
            <button className='bg-amber-500 font-bold p-3 absolute top-45 left-30'>Buy Now</button>
        
        </div>
        <div className=' h-100 w-150 m-4 mt-0 '>
            <div className=' h-50'>
                <img  className="h-50 w-150 object-cover rounded-4xl mb-4" src="https://media.istockphoto.com/id/151520407/photo/mixed-fruits.jpg?s=2048x2048&w=is&k=20&c=O0lILuNOwcOXl14-vxKmhCvWlj-ZPdDy_qKjTU3GK8A=" alt="" />
                <img  className="h-50 w-150 object-cover rounded-4xl" src="https://plus.unsplash.com/premium_photo-1663852297514-2211cfb8ae9b?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OXx8Zm9vZCUyMGJhY2tncm91bmR8ZW58MHx8MHx8fDA%3D" alt="" />
            
            </div>
        </div>
    </div>
  )
}

export default First