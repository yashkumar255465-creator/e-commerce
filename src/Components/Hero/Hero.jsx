import React from 'react'
import './Hero.css'
import  cart from '../Assests/cart.png'

const Hero = () => {
  return (
    <div className='hero'>
      <div className='hero-left'> 
        <h2> NEEW ARIVALS ONLY </h2>
      
   <div>
    <div className='hand-hand-icon'>
            <p> new</p>
      <img src={cart} alt="" />
</div>
  <p> collection</p>
  <p> for everyone</p>
    </div>
    <div className=" hero-latest-btn">
      <div> Latest Collection</div>
      <img src={cart} alt="cart icon"/>
    </div>
    </div>

     
    <div className='hero-right'>

      

      </div>
    </div>
  )
}

export default Hero
