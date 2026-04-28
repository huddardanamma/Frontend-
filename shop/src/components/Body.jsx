import React from 'react'
import './body.css'
const Body = ({img,name,price}) => {
  return (
    <div>
        <div className='card'>
            <img src={img} alt="" className='dress' />
            <h1>{name}</h1>
            <p>{price}</p>
            <button className='buttonstyle'>Add to cart</button>

        </div>
    </div>
  )
}

export default Body;
