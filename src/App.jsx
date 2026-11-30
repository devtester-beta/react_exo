import { useState } from "react";
import RestaurantList from "./components/RestaurantList";

export default function App() {
  const [favoriteIds, setFavorite] = useState([]);

  return (
    <div>
      <p>Favoris: {favoriteIds.length}</p>
      <RestaurantList favorites={favoriteIds} setFavorite={setFavorite} />
    </div>
  );
}
