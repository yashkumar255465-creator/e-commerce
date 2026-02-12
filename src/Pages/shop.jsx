import React from 'react'
import Hero from '../Components/Hero/Hero'
import Populer from '../Components/Populer/Populer'
import Offers from '../Components/Offers/Offers'
import NewCollection from '../Components/NewCollections/NewCollection'
import NewsLetter from '../Components/NewsLetter/NewsLetter'

const shop = () => {
  return (
    <div>
       <Hero/>
       <Populer/>
       <Offers/>
       <NewCollection/>
       <NewsLetter/>

    </div>
  )
}

export default shop
