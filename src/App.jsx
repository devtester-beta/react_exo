import { useState } from "react";
import RestaurantList from "./components/RestaurantList";
import { FavoriteProvider } from "./contexts/FavoriteContext";
import FavoriteList from "./components/FavoriteList";
import { CartProvider } from "./contexts/CartContext";
import ProductList from "./components/ProductList";
import CartList from "./components/CartList";

export default function App() {
  return (
    <>
      {/* <FavoriteProvider>
        <FavoriteList />
        <RestaurantList />
      </FavoriteProvider> */}
      <CartProvider>
        <CartList/>
        <ProductList />
      </CartProvider>
    </>
  );
}
