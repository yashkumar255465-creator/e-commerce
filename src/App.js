
import './App.css';
import Navbar from './Components/Assests/Navbar/Navbar';
import {BrowserRouter , Routes, Route} from 'react-router-dom';
import ShopCatagory from './Pages/ShopCatagory';
import Shop from './Pages/shop';
import Product from './Pages/Product';
import Cart from './Pages/Cart';
import LoginSingup from './Pages/LoginSingup';
import Footer from './Components/Footer/Footer';


function App() {
  return (
    <div >
      <BrowserRouter>
        
      <Navbar />
      <Routes>
        <Route path='/' element ={< Shop />} />
        <Route path='/men' element ={<ShopCatagory  category="men"/>} />
        <Route path='/women' element ={<ShopCatagory  category="woman"/>} />
        <Route path='/kids' element ={<ShopCatagory  category="kids"/>} />
        <Route path='/product' element ={< Product />} />
        <Route path=':productId' element ={< Product />} />
        

        <Route path='/Cart' element ={< Cart />} />
        <Route path='/login' element ={< LoginSingup/>} />
        
      

      </Routes>
      <Footer/>

      

      </BrowserRouter>

      
    </div>
  );
}

export default App;
