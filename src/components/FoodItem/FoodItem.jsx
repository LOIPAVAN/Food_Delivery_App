import React,{useContext} from 'react'
import "./FoodItem.css"
import { assets } from '../../assets/assets'
import { Store_Context } from '../../context/Store_Context'

const FoodItem = ({id,name,price,description,image}) => {

    const{cartItems,addToCart,removeFromCart} = useContext(Store_Context)
  return (
    <div className='food_item'>
        <div className="food_item_image_container">
            <img className='food_item_image' src={image} alt="" />
            {!cartItems[id]
                ?<img className ="add" onClick={() => addToCart(id)} src={assets.add_icon_white} alt="" />
                :<div className='food_item_counter'>
                    <img onClick={()=>removeFromCart(id)} src={assets.remove_icon_red} alt="" />
                    <p>{cartItems[id]}</p>
                    <img onClick={() => addToCart(id)} src={assets.add_icon_green} alt="" />

                </div>
            }
    </div>
    <div className='food_item_info'>
        <div className='food_item_name_rating'>
            <p>{name}</p>
            <img src={assets.rating_starts} alt="" />
        </div>
        <p className='food_item_description'>{description}</p>
        <p className='food_item_price'>${price}</p>
    </div>
    </div>
  )
}

export default FoodItem