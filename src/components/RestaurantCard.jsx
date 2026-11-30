export default function RestaurantCard({
  id,
  emoji,
  name,
  category,
  isFavorite,
  setFavorite,
  favorites
}) {
  return (
    <div>
      <p>{emoji}</p>
      <h3>{name}</h3>
      <small>{category}</small>
      {isFavorite ? <i>🩷</i> : <i>🤍</i>}
      {!isFavorite && (
        <button onClick={() => setFavorite([...favorites, id])}>Liker</button>
      )}
    </div>
  );
}
