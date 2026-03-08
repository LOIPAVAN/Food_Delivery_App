import { createContext, useState, useEffect } from "react"
import { food_list } from "../assets/assets"

export const Store_Context = createContext(null)

const StoreContextProvider = (props) => {

  const [cartItems, setCartItems] = useState({});

  const addToCart = (itemId) => {
    itemId = itemId.toString();
    if (!cartItems[itemId]) {
      setCartItems(prev => ({ ...prev, [itemId]: 1 }));
    } else {
      setCartItems(prev => ({ ...prev, [itemId]: prev[itemId] + 1 }));
    }
  }

  const removeFromCart = (itemId) => {
    itemId = itemId.toString();

    setCartItems(prev => ({ ...prev, [itemId]: prev[itemId] - 1 }));
  }

  const get_Total_Cart_Amount = () => {
    let total_Amount = 0;
    for (const item in cartItems) {
      if (cartItems[item] > 0) {
        let iteminfo = food_list.find((product) => product._id === item);
        total_Amount += iteminfo.price * cartItems[item];

      }

    }
    return total_Amount;
  }
   const contextValue = {
    food_list,
    cartItems,
    setCartItems,
    addToCart,
    removeFromCart,
    get_Total_Cart_Amount
  };

  return (
    <Store_Context.Provider value={contextValue}>
      {props.children}
    </Store_Context.Provider>
  )
}

export default StoreContextProvider