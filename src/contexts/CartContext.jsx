import { createContext, useReducer } from "react";
import cartReducer from "../reducers/cartReducer";

export const CartContext = createContext();

export function CartProvider({ children }) {
  const initialState = {
    items: [
      {
        id: 1,
        name: "Clavier mécanique",
        price: 25000,
        category: "Informatique",
        quantity: 1
      },
    ],
  };
  const [cart, dispatch] = useReducer(cartReducer, initialState);

  function inCart(id){
    return cart.items.some((p) => p.id === id);
  }

  return (
    <CartContext.Provider value={{ cart, inCart, dispatch }}>
      {children}
    </CartContext.Provider>
  );
}
