import React, { useState } from 'react'
import "./Home.css"
import Header from "../components/Header/Header";
import ExploreMenu from "../components/exploreMenu/Explore_Menu";
import FoodDisplay from "../components/food_Display/FoodDisplay";
import AppDownload from '../components/AppDownload/AppDownload';

const  Home = ()  => {
  const [category,setcategory] = useState("All");
  return (
  <div>
   <Header/>
   <ExploreMenu category={category} setcategory={setcategory}/>
   <FoodDisplay category={category}/>
   <AppDownload/>
  </div>
  )
}

export default Home