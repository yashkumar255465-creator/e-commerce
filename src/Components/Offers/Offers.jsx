import React from 'react'
import './Offers.css'
import img5 from '../Assests/img5.jpg';

const Offers = () => {
  return (
    <div className='offers'>
        <div className="offers-left">
            <h1> Exclusion</h1>
            <h1> Offers For You</h1>
            <p>ONLY ON BEST SELLERS PRODUCTS</p>
            <button>Check Now</button>

        </div>
        <div className="offers-right">
            <img src={img5} alt="offer" />

      
    </div>
    </div>
  )
}

export default Offers
