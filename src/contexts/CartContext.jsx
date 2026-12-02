import { createContext, useReducer } from "react";
import cartReducer from "../reducers/cartReducer";
import { validateNumber, validateString } from "../utils/cartValidation";

export const CartContext = createContext();
const initialState = () => {
  const init = {
    items: [
    ],
  };

  try {
    const rawCart = localStorage.getItem("cart");
    if (!rawCart) return init;

    const parsed = JSON.parse(rawCart);

    // 1. Vérifie que parsed est un objet avec uniquement la clé "items" (un tableau)
    const isValidRoot =
      typeof parsed === "object" &&
      parsed !== null &&
      !Array.isArray(parsed) &&
      Object.keys(parsed).length === 1 &&
      Array.isArray(parsed.items);

    if (!isValidRoot) return init;

    // 2. Vérifie la structure exacte et les types de chaque article
    const expectedKeys = ["id", "name", "price", "category", "quantity"];
    const hasValidItems = parsed.items.every(
      (item) => 
        typeof item === "object" &&
        item !== null &&
        !Array.isArray(item) &&
        Object.keys(item).length === expectedKeys.length &&
        expectedKeys.every((key) => Object.hasOwn(item, key)) &&
        validateNumber(item.id) &&
        validateString(item.name) &&
        validateNumber(item.price) &&
        validateString(item.category) &&
        validateNumber(item.quantity) &&
        Number.isInteger(item.quantity) &&
        Number.isInteger(item.id) &&
        item.price > 0 &&
        item.id > 0 &&
        item.quantity > 0
    );

    return hasValidItems ? parsed : init;
  } catch {
    return init;
  }
};
export function CartProvider({ children }) {
  const [cart, dispatch] = useReducer(cartReducer, undefined,initialState);

  function inCart(id){
    return cart.items.some((p) => p.id === id);
  }

  return (
    <CartContext.Provider value={{ cart, inCart, dispatch }}>
      {children}
    </CartContext.Provider>
  );
}
