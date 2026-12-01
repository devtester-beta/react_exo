import { useContext } from "react";
import { products } from "../datas";
import { CartContext } from "../contexts/CartContext";

export default function ProductList() {
  const { inCart, dispatch } = useContext(CartContext);
  return (
    <div>
      {products.map((prod) => (
        <div key={prod.id}>
          {inCart(prod.id) && (<span>🛒</span>)}
          <p>Nom: {prod.name}</p>
          <p>Prix: ${prod.price}</p>
          <p>Categorie: {prod.category}</p>
          <button
            onClick={() =>
              dispatch({
                type: "ADD_PRODUCT",
                payload: prod,
              })
            }
          >
            Ajouter
          </button>
        </div>
      ))}
    </div>
  );
}
