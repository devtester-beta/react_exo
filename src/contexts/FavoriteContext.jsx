import { createContext, useState } from "react";

const FavoriteContext = createContext();

export function FavoriteProvider() {
  const [favoriteIds, setFavorite] = useState([]);

  return (
    <FavoriteContext.Provider value={{ favoriteIds, setFavorite }}>
    </FavoriteContext.Provider>
  );
}