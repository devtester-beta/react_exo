import restaurants from "../datas";
import RestaurantCard from "./RestaurantCard";

const restos = restaurants;

export default function RestaurantList({favorites=[], setFavorite})
{

    function isFavorite(id){
        const res = favorites.filter((e) => e === id);
        return res[0];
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
            setFavorite={setFavorite}
            favorites={favorites}
          />
        ))}
      </div>
    );    
}