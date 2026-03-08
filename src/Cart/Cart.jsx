import React, { useContext } from 'react'
import "./Cart.css"
import { Store_Context } from '../context/Store_Context'
import { useNavigate } from 'react-router-dom';

const Cart = () => {
  const { cartItems, food_list, removeFromCart, get_Total_Cart_Amount } = useContext(Store_Context);
  const navigate = useNavigate();
  return (
    <div className='cart'>
      <div className='cart_item'>
        <div className="cart_items_title">
          <p>Items</p>
          <p>Title</p>
          <p>Price</p>
          <p>Quantity</p>
          <p>Total</p>
          <p>Remove</p>
        </div>

        <br />
        <hr />
        {food_list.map((item, index) => {
          if (cartItems[item._id] > 0) {
            return (
              <div>
                <div className='cart_items_title cart_items_item'>
                  <img src={item.image} alt=" " />
                  <p>{item.name}</p>
                  <p>${item.price}</p>
                  <p>{cartItems[item._id]}</p>
                  <p>${item.price * cartItems[item._id]}</p>
                  <p onClick={() => removeFromCart(item._id)} className='cross'>x</p>
                </div>
                <hr />
              </div>

            );
          }
          return null;
        })}
      </div>
      <div className='cart_bottom'>
        <div className='cart_total'>
          <h2>cart Totals</h2>
          <div>
            <div className='cart_total_details'>
              <p>Subtotal</p>
              <p>${get_Total_Cart_Amount()}</p>
            </div>
            <hr />
            <div className='cart_total_details'>
              <p>Delivery fees</p>
              <p>${2}</p>
            </div>
            <hr/>
            <div className='cart_total_details'>
              <b>Total</b>
              <b>${get_Total_Cart_Amount() + 2}</b>
            </div>
          
           
          </div>
           <button onClick={()=> navigate('./order')}>PROCESSED TO CHECKOUT</button>
        </div>
        <div className='cart_promocode'>
          <div>
            <p>If You Have A Promo code, Enter It Here</p>
            <div className='cart_promocode_input'>
              <input type="text" placeholder='Enter Your Promo code' />
              <button>Apply</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Cart