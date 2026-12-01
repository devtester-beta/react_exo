import { useContext } from "react";
import { products } from "../datas";
import { CartContext } from "../contexts/CartContext";

export default function ProductList() {
  const { inCart, dispatch } = useContext(CartContext);
  return (
    <div id="productBox">
      <h3>Articles</h3>
      <div id="productList">
        {products.map((prod) => (
          <div key={prod.id}>
            <h4>{prod.name}</h4>
            <p>Prix: ${prod.price}</p>
            <p>Categorie: {prod.category}</p>
            <button
              type="button"
              onClick={() =>
                dispatch({
                  type: "ADD_PRODUCT",
                  payload: prod,
                })
              }
            >
              Ajouter {inCart(prod.id) && <span>🛒</span>}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
