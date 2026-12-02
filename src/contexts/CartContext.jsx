import { createContext, useEffect, useReducer, useState } from "react";
import cartReducer from "../reducers/cartReducer";
import { validateProduct } from "../utils/cartValidation";

export const CartContext = createContext();

const initialState = () => {
  const init = {
    items: [],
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
    const hasValidItems = parsed.items.every(validateProduct);
    return hasValidItems ? parsed : init;
  } catch {
    return init;
  }
};

export function CartProvider({ children }) {
  const [cart, dispatch] = useReducer(cartReducer, undefined, initialState);
  const [persistenceError, setPersistenceError] = useState(null);

  function inCart(id) {
    return cart.items.some((p) => p.id === id);
  }

  useEffect(() => {
    try {
      localStorage.setItem("cart", JSON.stringify(cart));
      setPersistenceError(null);
    } catch (error) {
      console.error(error);
      setPersistenceError("Erreur lors de la persistance");
    }
  }, [cart]);

  return (
    <CartContext.Provider value={{ cart, inCart, dispatch, persistenceError }}>
      {children}
    </CartContext.Provider>
  );
}
