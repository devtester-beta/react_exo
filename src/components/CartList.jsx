import { useContext } from "react";
import { CartContext } from "../contexts/CartContext";
import "./cartlist.css";

export default function CartList() {
  const { cart, dispatch } = useContext(CartContext);
  return (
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
        {cart.items.map((prod) => (
          <tr key={prod.id}>
            <td>{prod.name}</td>
            <td>${prod.price}</td>
            <td>{prod.quantity}</td>
            <td>${prod.quantity * prod.price}</td>
            <td>
              <button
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
                onClick={() =>
                  dispatch({
                    type: "REMOVE_PRODUCT",
                    payload: prod,
                  })
                }
              >
                Retirer
              </button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
