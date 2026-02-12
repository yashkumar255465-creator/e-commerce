import React from 'react'
import './Footer.css'
import logo from '../../Assests/logo.png'
import pinterest from '../../Assests/pinterest-icon.png'
import whatsapp from '../../Assests/whatsapp.jpg'
import Intagram from '../../Assests/Instagram.png'


const Footer = () => {
  return (
    <div className='footer'>
    <div className="footer-logo">
        <img src={logo} alt="Logo"/>
        <p> SHOPPER</p>
    </div>

    <ul className="footer-links">
    <li>Company </li>
     <li>Product </li>
      <li> about</li>
       <li> contact</li>

    </ul>
              <div className="footer-social-icon">
        <div className="footer-icons-container">
            <img src={pinterest} alt="Pinterest"/>
   
        </div>
        <div className="footer-icons-container">
            <img src={whatsapp} alt="WhatsApp"/>
   
        </div>
        <div className="footer-icons-container">
            <img src={Intagram} alt="Instagram"/>
   
        </div>
    </div>
    <div className="footer-copyright">
        <hr/>
        <p>&copy; 2024 Shopper. All rights reserved.</p>

    </div>
      
    </div>
  )
}

export default Footer





// import React from 'react'
// import './Footer.css'
// import logo from '../../Assests/logo.jpg'
// import pinterest from '../../Assets/pinterest-icon.png'
// import whatsapp from '../../Assets/whatsapp.jpg'
// import instagram from '../../Assets/Instagram.png'


// const Footer = () => {
//   return (
//     <div className='footer'>
//       <div className="footer-logo">
//         <img src={logo} alt=""/>
//         <p>SHOPPER</p>
//       </div>

//       <ul className="footer-links">
//         <li>Company</li>
//         <li>Product</li>
//         <li>About</li>
//         <li>Contact</li>
//       </ul>

//       <div className="footer-social-icon">
//         <div className="footer-icons-container">
//           <img src={pinterest} alt="Pinterest"/>
//         </div>
//         <div className="footer-icons-container">
//           <img src={whatsapp} alt="WhatsApp"/>
//         </div>
//         <div className="footer-icons-container">
//           <img src={instagram} alt="Instagram"/>
//         </div>
//       </div>

//       <div className="footer-copyright">
//         <hr/>
//         <p>&copy; 2024 Shopper. All rights reserved.</p>
//       </div>
//     </div>
//   )
// }

// export default Footer
