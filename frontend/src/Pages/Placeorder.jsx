import React, { useContext } from 'react'
import "./../Styles/Placeorder.css"
import { StoreContext } from '../Context/StoreContext'

export const Placeorder = () => {
  const {getTotalCartAmount} = useContext(StoreContext)
  return (
    <form action="" className="place-order">
      <div className="place-order-left">
        <p className="title">Delivery Information</p>
        <div className="multi-fields">
          <input type="text" name="" id="" placeholder='First Name'/>
          <input type="text" name="" id="" placeholder='Last Name' />
        </div>
        <input type="text" name="" id="" placeholder='Email address'/>
        <input type="text" name="" id="" placeholder='street' />
        <div className="multi-fields">
          <input type="text" name="" id="" placeholder='City'/>
          <input type="text" name="" id="" placeholder='State' />
        </div>
        <div className="multi-fields">
          <input type="text" name="" id="" placeholder='Zip Code'/>
          <input type="text" name="" id="" placeholder='Country' />
        </div>
        <input type="text" name="" id=""  placeholder='Phone'/>

      </div>
      <div className="place-order-right">
      <div className="cart-total">
        <h2>Cart Totals</h2>
        <div className="cart-total-details">
          <p>Subtotal</p>
          <p>${getTotalCartAmount()}</p>
        </div>
        <hr />

        <div className="cart-total-details">
          <p>Delivery Fee</p>
          <p>${getTotalCartAmount()===0?0:2}</p>
        </div>
        <hr />
        <div className="cart-total-details">
          <p>Total</p>
          <p>${getTotalCartAmount()===0?0:getTotalCartAmount()+2}</p>
        </div>
        
     
      <button>PROCEED TO PAYMENT</button>
       </div>
      </div>

    </form>
  )
}
