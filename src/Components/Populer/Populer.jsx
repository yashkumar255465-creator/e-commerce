// import React from 'react'
// import './Populer.css'
// import {all_product} from './all_product'
// import Item from '../Item/Item'

// const Populer = () => {
//   return (
//     <div className='populer'>
//         <h1> POPULAR IN WOMAN</h1>
//         <div className='populer-items'>
//             {all_product.map((item, i) => {
//                 return <Item key={i} id={item.id} name={item.name} image={item.image} new_price={item.new_price} old_price={item.old_price}/>
//             })}
//         </div>
//     </div>
//   )
// }


// export default Populer
import React from 'react';
import './Populer.css';
import all_product from '../Assests/all_product';
import Item from '../Item/Item';

const Populer = () => {
  return (
    <div className='populer'>
      <h1>POPULAR IN WOMEN</h1>
      <div className='populer-items'>
        {all_product.map((item) => (
          <Item
            key={item.id}
            id={item.id}
            name={item.name}
            image={item.image}
            new_price={item.new_price}
            old_price={item.old_price}
          />
        ))}
      </div>
    </div>
  );
};

export default Populer;
