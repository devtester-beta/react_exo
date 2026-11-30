export default function RestaurantCard({
  id,
  emoji,
  name,
  category,
  isFavorite,
  onToggleFavorite,
}) {
  return (
    <div>
      <p>{emoji}</p>
      <h3>{name}</h3>
      <small>{category}</small>
      {isFavorite ? <i>🩷</i> : <i>🤍</i>}
      {!isFavorite ? (
        <button onClick={() => onToggleFavorite(id)}>Liker</button>
      ) : (
        <button onClick={() => onToggleFavorite(id)}>Disliker</button>
      )}
    </div>
  );
}
