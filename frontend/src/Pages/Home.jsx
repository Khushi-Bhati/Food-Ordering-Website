import React, { useState } from 'react'
import "./../Styles/Home.css"
import Header from '../Components/Header'
import Exploremenu from '../Components/Exploremenu'
import FoodDisplay from '../Components/FoodDisplay'
import AppDownload from '../Components/AppDownload'


const Home = () => {
  const [category,setCategory] = useState("All")
  return (
    <div>
        <Header/>
        <Exploremenu category={category} setCategory={setCategory}/>
        
        <FoodDisplay category={category} setCategory={setCategory}/>
        <AppDownload/>
    </div>
  )
}

export default Home
