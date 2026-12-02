import { useContext } from "react";
import { CartContext } from "../contexts/CartContext";

export default function CartList() {
  const { cart, dispatch, persistenceError } = useContext(CartContext);
  return (
    <div id="cartList">
      {persistenceError && <p className="error">{persistenceError}</p>}
      <h3>🛒 Panier ({cart.items.length})</h3>
      <table>
        <thead>
          <tr>
            <td>Nom</td>
            <td>Prix</td>
            <td>Quantité</td>
            <td>Sous Total</td>
            <td>Action</td>
          </tr>
        </thead>
        <tbody>
          {cart.items.length > 0 ? (
            cart.items.map((prod) => (
              <tr key={prod.id}>
                <td>{prod.name}</td>
                <td>${prod.price}</td>
                <td>{prod.quantity}</td>
                <td>${prod.quantity * prod.price}</td>
                <td>
                  <button
                    type="button"
                    onClick={() =>
                      dispatch({
                        type: "UPDATE_QUANTITY",
                        payload: { id: prod.id, quantity: prod.quantity + 1 },
                      })
                    }
                  >
                    Augmentez
                  </button>
                  <button
                    type="button"
                    disabled={prod.quantity <= 1}
                    onClick={() =>
                      dispatch({
                        type: "UPDATE_QUANTITY",
                        payload: { id: prod.id, quantity: prod.quantity - 1 },
                      })
                    }
                  >
                    Reduire
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      dispatch({
                        type: "REMOVE_PRODUCT",
                        payload: { id: prod.id },
                      })
                    }
                  >
                    Retirer
                  </button>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan={5}>Aucun article dans le panier</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
