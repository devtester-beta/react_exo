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
            const res = favorites.filter((e) => e!==id);
            setFavorite([...res]);
        }else{
            setFavorite([...favorites, id]);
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
            onClick={onToggleFavorite}
          />
        ))}
      </div>
    );    
}