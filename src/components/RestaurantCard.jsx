export default function RestaurantCard({emoji, name, category}) 
{
    return (
        <div>
            <p>{emoji}</p>
            <h3>{name}</h3>
            <small>{category}</small>
        </div>
    )   
}
