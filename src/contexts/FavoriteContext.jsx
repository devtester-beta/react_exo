import { createContext, useState } from "react";

export const FavoriteContext = createContext();

export function FavoriteProvider({ children }) {
  const [favoriteIds, setFavoriteIds] = useState([]);

  function toggleFavorite(id) {
    setFavoriteIds((previous) => {
      if (previous.includes(id)) return previous.filter((e) => e !== id);
      return [...previous, id];
    });
  }

  function isFavorite(id) {
    return favoriteIds.includes(id);
  }

  return (
    <FavoriteContext.Provider
      value={{ favoriteIds, toggleFavorite, isFavorite }}
    >
      {children}
    </FavoriteContext.Provider>
  );
}
