import React, { useContext } from 'react'
import "./FoodDisplay.css"
import { Store_Context } from '../../context/Store_Context'
import FoodItem from '../FoodItem/FoodItem'

const FoodDisplay = ({category}) => {
    const {food_list} = useContext(Store_Context)
  return (
    <div className="food_display" id="food_display">
        <h2>Top Dishes For You</h2>
        <div className="food_display_list">
          {food_list.map((item,index)=>{
            if(category==="All"|| category===item.category){
              return <FoodItem key={index} id={item._id} name={item.name} price={item.price} description={item.description} image={item.image}/>
            }
          })}
        </div>
        </div>
  )
}

export default FoodDisplay