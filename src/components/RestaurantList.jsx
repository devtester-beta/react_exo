import restaurants from "../datas";
import RestaurantCard from "./RestaurantCard";

const restos = restaurants;

export default function RestaurantList()
{
    return (
        <div>
            {restos.map((r) => <RestaurantCard key={r.id} emoji={r.emoji} name={r.name} category={r.category}/>)}
        </div>
    )    
}