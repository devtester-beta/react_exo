export default function RestaurantCard({
  id,
  emoji,
  name,
  category,
  isFavorite,
  onClick,
}) {
  return (
    <div>
      <p>{emoji}</p>
      <h3>{name}</h3>
      <small>{category}</small>
      {isFavorite ? <i>🩷</i> : <i>🤍</i>}
      {!isFavorite ? (
        <button onClick={() => onClick(id)}>Liker</button>
      ) : (
        <button onClick={() => onClick(id)}>Disliker</button>
      )}
    </div>
  );
}
