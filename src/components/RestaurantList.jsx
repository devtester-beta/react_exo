import { useContext } from "react";
import {restaurants} from "../datas";
import RestaurantCard from "./RestaurantCard";
import { FavoriteContext } from "../contexts/FavoriteContext";

const restos = restaurants;

export default function RestaurantList() {
    const { toggleFavorite, isFavorite } = useContext(FavoriteContext);

  return (
    <div>
      {restos.map((r) => (
        <RestaurantCard
          key={r.id}
          id={r.id}
          emoji={r.emoji}
          name={r.name}
          category={r.category}
          isFavorite={isFavorite(r.id)}
          onToggleFavorite={toggleFavorite}
        />
      ))}
    </div>
  );
}
