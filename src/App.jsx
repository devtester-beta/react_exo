import { useState } from "react";
import RestaurantList from "./components/RestaurantList";
import { FavoriteProvider } from "./contexts/FavoriteContext";
import FavoriteList from "./components/FavoriteList";

export default function App() {

  return (
      <FavoriteProvider>
        <FavoriteList />
        <RestaurantList />
      </FavoriteProvider>
  );
}
