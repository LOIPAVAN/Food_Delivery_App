import React, {useContext}  from 'react'
import "./PlaceOrder.css"
import { Store_Context } from '../context/Store_Context';

const PlaceOrder = ()=> {

  const {get_Total_Cart_Amount} = useContext(Store_Context);
  return (
    <form className='place_order'>
      <div className='place_order_left'>
        <p className='title'>Delivery Information</p>
        <div className='Multi_fields'>
          <input type="text" placeholder='First Name'/>
          <input type="text" placeholder='Last Name'/>
        </div>
        <input type="text" placeholder='Email Address' />
        <input type="text" placeholder="Street" />
        <div className='Multi_fields'>
          <input type="text" placeholder='City'/>
          <input type="text" placeholder='State'/>
        </div>
         <div className='Multi_fields'>
          <input type="text" placeholder='Zip_Code'/>
          <input type="text" placeholder='Country'/>
        </div>
        <input type="text" placeholder='Phone Number' />
        </div>
        <div className='place_order_right'>
              <div className='cart_total'>
          <h2>Cart Totals</h2>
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
           <button>PROCESSED TO PAYMENT</button>
        </div>
        </div>
    </form>
  )
}

export default PlaceOrder