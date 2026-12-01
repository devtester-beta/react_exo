import { useContext } from "react";
import { FavoriteContext } from "../contexts/FavoriteContext";
import RestaurantCard from "./RestaurantCard";
import {restaurants} from "../datas";

const restos = restaurants;

export default function FavoriteList()
{
    const { favoriteIds, toggleFavorite, isFavorite } = useContext(FavoriteContext);

    return (
      <div>
        <p>Favoris: {favoriteIds.length}</p>
        <div>
          {restos.map(
            (r) =>
              isFavorite(r.id) && (
                <RestaurantCard
                  key={r.id}
                  id={r.id}
                  emoji={r.emoji}
                  name={r.name}
                  category={r.category}
                  isFavorite={isFavorite(r.id)}
                  onToggleFavorite={toggleFavorite}
                />
              ),
          )}
        </div>
        <hr />
      </div>
    );
}