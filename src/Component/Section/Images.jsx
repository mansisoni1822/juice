import React from 'react'

const Images = (props) => {
  return (
    <>
    <img
      src={props.image}
      className='w-35 h-35 rounded-full object-cover'
      
    />
    </>
  )
}

export default Images
