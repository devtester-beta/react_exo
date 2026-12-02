function validatePayload(
  payload = {},
  keys = ["id", "name", "price", "category"],
) {
  const payloadKeys = Object.keys(payload);
  const uniqueKeys = new Set(keys);

  const isValid =
    payloadKeys.length === uniqueKeys.size &&
    payloadKeys.every((key) => uniqueKeys.has(key));

  return isValid;
}

export default function cartReducer(state, action) {
  switch (action.type) {
    case "ADD_PRODUCT":
      if (!validatePayload(action.payload)) return state;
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
      if (!validatePayload(action.payload, ["id"])) return state;
      if (!state.items.some((p) => p.id === action.payload.id)) {
        return state;
      }
      return {
        ...state,
        items: state.items.filter((prod) => prod.id !== action.payload.id),
      };

    case "UPDATE_QUANTITY": {
      if (!validatePayload(action.payload, ["id", "quantity"])) return state;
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
