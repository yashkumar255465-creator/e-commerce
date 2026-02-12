
import React from 'react'
import './Navbar.css'
import logo from '../logo.jpg'
import cart_icon from '../cart-icon.svg'
import { useState } from 'react'

const Navbar = () => {

  const [menu , setMenu] = useState("shop");
  return (
    <div className='navbar'>
      <div className='nav-logo'>
        <img src={logo} alt='logo' height='40' width='40'/>
        <p>SHOPPER</p>
      </div>

      <ul className='nav-menu'>
        <li onClick={()=>setMenu("shop")}><link style={{textDecoration: 'none'}} to='/'>Shop</link>{menu==="shop"?<hr/>:<></>}</li>
        <li onClick={()=>setMenu("men")}><link style={{textDecoration: 'none'}} to='/men'>Men</link>{menu==="men"?<hr/>:<></>}</li>
        <li onClick={()=>setMenu("women")}><link style={{textDecoration: 'none'}} to='/women'>Women</link>{menu==="women"?<hr/>:<></>}</li>
        <li onClick={()=>setMenu("kids")}><link style={{textDecoration: 'none'}} to='/kids'>Kids</link>{menu==="kids"?<hr/>:<></>}</li>
      </ul>

      <div className='nav-cart'>
        <link to='/login'><button>Login</button></link>
        <link to='/Cart'><img src={cart_icon} alt='cart-icon' height='40' width='40'/></link>
        <div className='cart-count'>0</div>
      </div>
    </div>
  )
}

export default Navbar
