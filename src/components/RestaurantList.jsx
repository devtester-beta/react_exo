import restaurants from "../datas";
import RestaurantCard from "./RestaurantCard";

const restos = restaurants;

export default function RestaurantList({favorites=[], setFavorite})
{

    function isFavorite(id){
        return favorites.includes(id);
    }

    function onToggleFavorite(id){
        if(isFavorite(id)){
            setFavorite((previous) => [...previous.filter((e) => e !== id)]);
        }else{
            setFavorite((previous) => [...previous, id]);
        }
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