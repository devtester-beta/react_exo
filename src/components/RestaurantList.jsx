import restaurants from "../datas";
import RestaurantCard from "./RestaurantCard";

const restos = restaurants;

export default function RestaurantList({favorites=[], setFavorite})
{

    function isFavorite(id){
        return favorites.includes(id);
    }

    function onToggleFavorite(id){
        setFavorite((previous) => {
            if (previous.includes(id)) return previous.filter((e) => e !== id);
            return [...previous, id];
        });
    }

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
            onToggleFavorite={onToggleFavorite}
          />
        ))}
      </div>
    );    
}