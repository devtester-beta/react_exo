import { useReducer } from "react";

function reducer(state, action) {
  switch (action.type) {
    case "ADD_PRODUCT":
      if (!state.items.some((p) => p.id === action.payload.id)) {
        return {
          ...state,
          items: [...state.items, { ...action.payload, quantity: 1 }],
        };
      }
      return {
        ...state,
        items: state.items.map((prod) => {
          if (prod.id === action.payload.id) {
            return { ...prod, quantity: prod.quantity + 1 };
          }
          return prod;
        }),
      };

    case "REMOVE_PRODUCT":
      if (!state.items.some((p) => p.id === action.payload.id)) {
        return state;
      }
      return {
        ...state,
        items: state.items.filter((prod) => prod.id !== action.payload.id),
      };

    case "UPDATE_QUANTITY": {
      const index = state.items.findIndex(
        (item) => item.id === action.payload.id,
      );

      if (
        index !== -1 &&
        Number.isInteger(action.payload.quantity) &&
        action.payload.quantity > 0 &&
        state.items[index].quantity !== action.payload.quantity
      ) {
        const updatedItems = [...state.items];
        updatedItems[index] = {
          ...updatedItems[index],
          quantity: action.payload.quantity,
        };

        return {
          ...state,
          items: updatedItems,
        };
      }
      return state;
    }

    default:
      return state;
  }
}

export default function Panier() {
  const [count, dispatch] = useReducer(reducer, 0);

  return (
    <div>
      <p>Compteur : {count}</p>
      <button onClick={() => dispatch({ type: "INCREMENT" })}>
        Incrementer [++]
      </button>
      <button onClick={() => dispatch({ type: "INCREMENT_BY", payload: 5 })}>
        Incrementer de 5 [+= 5]
      </button>
      <button onClick={() => dispatch({ type: "DECREMENT" })}>
        Decrementer [--]
      </button>
      <button onClick={() => dispatch({ type: "RESET" })}>Reset [=0]</button>
    </div>
  );
}
