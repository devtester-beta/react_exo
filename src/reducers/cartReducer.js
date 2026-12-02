function validatePayload(
  payload = {},
  keys = ["id", "name", "price", "category"],
) {
  // 1. Vérification des types et des valeurs vides
  const isPayloadValidObject =
    typeof payload === "object" && payload !== null && !Array.isArray(payload);
  const isKeysValidArray = Array.isArray(keys) && keys.length > 0;

  if (!isPayloadValidObject || !isKeysValidArray) {
    return false;
  }

  const payloadKeys = Object.keys(payload);
  if (payloadKeys.length === 0) {
    return false;
  }

  // 2. Vérification de la correspondance exacte des clés
  const uniqueKeys = new Set(keys);
  if (uniqueKeys.size !== keys.length) {
    return false;
  }

  const isValid =
    payloadKeys.length === uniqueKeys.size &&
    payloadKeys.every((key) => uniqueKeys.has(key));

  return isValid;
}

function validateString(value) {
  return typeof value === "string" && value.trim().length > 0;
}

function validateNumber(value) {
  return typeof value === "number" && Number.isFinite(value);
}

export default function cartReducer(state, action) {
  if (!validatePayload(action, ["type", "payload"])) {
    return state;
  }
  
  switch (action.type) {
    case "ADD_PRODUCT":
      if (
        !validatePayload(action.payload) ||
        !validateNumber(action.payload.id) ||
        !validateNumber(action.payload.price) ||
        !validateString(action.payload.name) ||
        !validateString(action.payload.category) ||
        !Number.isInteger(action.payload.id) ||
        action.payload.id < 1 ||
        action.payload.price <= 0
      ) {
        return state;
      }
      if (!state.items.some((p) => p.id === action.payload.id)) {
        return {
          ...state,
          items: [...state.items, { ...action.payload, quantity: 1 }],
        };
      } else {
        return {
          ...state,
          items: state.items.map((prod) => {
            if (prod.id === action.payload.id) {
              return { ...prod, quantity: prod.quantity + 1 };
            }
            return prod;
          }),
        };
      }

    case "REMOVE_PRODUCT":
      if (
        !validatePayload(action.payload, ["id"]) ||
        !validateNumber(action.payload.id) ||
        !Number.isInteger(action.payload.id) ||
        action.payload.id < 1
      ) {
        return state;
      }
      if (!state.items.some((p) => p.id === action.payload.id)) {
        return state;
      }
      return {
        ...state,
        items: state.items.filter((prod) => prod.id !== action.payload.id),
      };

    case "UPDATE_QUANTITY": {
      if (
        !validatePayload(action.payload, ["id", "quantity"]) ||
        !validateNumber(action.payload.id) ||
        !validateNumber(action.payload.quantity) ||
        !Number.isInteger(action.payload.quantity) ||
        !Number.isInteger(action.payload.id) ||
        action.payload.id < 1 ||
        action.payload.quantity < 1
      ) {
        return state;
      }
      const index = state.items.findIndex(
        (item) => item.id === action.payload.id,
      );

      if (
        index !== -1 &&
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
