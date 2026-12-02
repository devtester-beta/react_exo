import cartReducer from "./cartReducer";
import { describe, expect, test } from "vitest";

const state = {
  items: [],
};
describe("validation de 'action'", () => {
  test("rejette action sans payload", () => {
    const action = { type: "ok" };
    expect(cartReducer(state, action)).toBe(state);
  });

  test("rejette action sans type", () => {
    const action = { payload: {} };
    expect(cartReducer(state, action)).toBe(state);
  });

  test("rejette action avec une propriété supplementaire", () => {
    const action = {
      type: "ADD_PRODUCT",
      payload: { id: 1, name: "ok", price: 500, category: "development" },
      extra: true,
    };
    expect(cartReducer(state, action)).toBe(state);
  });
});

describe("validation de 'ADD_PRODUCT' de cartReducer", () => {
  test("ajout d'un nouveau produit sans erreur", () => {
    const action = {
      type: "ADD_PRODUCT",
      payload: { id: 1, name: "ok", price: 500, category: "development" },
    };
    expect(cartReducer(state, action)).toEqual({
      items: [
        {
          id: 1,
          name: "ok",
          price: 500,
          category: "development",
          quantity: 1,
        },
      ],
    });
  });

  test("ajout d'un nouveau produit, reference doit être differente entre le nouveau state et l'ancien", () => {
    const action = {
      type: "ADD_PRODUCT",
      payload: { id: 1, name: "ok", price: 500, category: "development" },
    };
    expect(cartReducer(state, action)).not.toBe(state);
  });

  test("ajout d'un nouveau produit, reference doit être differente entre le nouvel items et state.items", () => {
    const action = {
      type: "ADD_PRODUCT",
      payload: { id: 1, name: "ok", price: 500, category: "development" },
    };
    const cart = cartReducer(state, action);
    expect(cart.items).not.toBe(state.items);
  });

  test("ajout d'un nouveau produit, reference doit être differente entre items[0] et action.payload", () => {
    const action = {
      type: "ADD_PRODUCT",
      payload: { id: 1, name: "ok", price: 500, category: "development" },
    };
    const cart = cartReducer(state, action);
    expect(cart.items[0]).not.toBe(action.payload);
  });

  test("ajout d'un produit déjà existant sans erreur", () => {
    const action = {
      type: "ADD_PRODUCT",
      payload: { id: 1, name: "ok", price: 500, category: "development" },
    };
    const state = {
      items: [
        { id: 1, name: "ok", price: 500, category: "development", quantity: 2 },
        { id: 2, name: "nope", price: 100, category: "desk", quantity: 4 },
      ],
    };
    const originalProduct1 = state.items[0];
    const originalProduct2 = state.items[1];
    const result = cartReducer(state, action);
    expect(result).toEqual({
      items: [
        { id: 1, name: "ok", price: 500, category: "development", quantity: 3 },
        { id: 2, name: "nope", price: 100, category: "desk", quantity: 4 },
      ],
    });
    expect(result).not.toBe(state);
    expect(result.items).not.toBe(state.items);
    expect(result.items[0]).not.toBe(originalProduct1);
    expect(result.items[1]).toBe(originalProduct2);
  });

  test("rejet d'ajout d'un nouveau produit avec prix négatif", () => {
    const action = {
      type: "ADD_PRODUCT",
      payload: { id: 1, name: "ok", price: -500, category: "development" },
    };
    const cart = cartReducer(state, action);
    expect(cart).toBe(state);
  });

  test("rejet d'ajout d'un nouveau produit avec prix = 0", () => {
    const action = {
      type: "ADD_PRODUCT",
      payload: { id: 1, name: "ok", price: 0, category: "development" },
    };
    const cart = cartReducer(state, action);
    expect(cart).toBe(state);
  });

  test("ajout d'un nouveau produit avec prix positif décimal", () => {
    const action = {
      type: "ADD_PRODUCT",
      payload: { id: 1, name: "ok", price: 0.99, category: "development" },
    };
    const cart = cartReducer(state, action);
    expect(cart).not.toBe(state);
    expect(cart).toEqual({
      items: [
        {
          id: 1,
          name: "ok",
          price: 0.99,
          category: "development",
          quantity: 1,
        },
      ],
    });
  });

  test("rejet d'ajout d'un nouveau produit avec id invalide", () => {
    const action = {
      type: "ADD_PRODUCT",
      payload: { id: 1.5, name: "ok", price: 500, category: "development" },
    };
    const cart = cartReducer(state, action);
    expect(cart).toBe(state);
  });

  test("rejet d'ajout d'un nouveau produit avec id 0", () => {
    const action = {
      type: "ADD_PRODUCT",
      payload: { id: 0, name: "ok", price: 500, category: "development" },
    };
    const cart = cartReducer(state, action);
    expect(cart).toBe(state);
  });

  test("rejet d'ajout d'un nouveau produit avec name=''", () => {
    const action = {
      type: "ADD_PRODUCT",
      payload: { id: 1, name: '', price: 500, category: "development" },
    };
    const cart = cartReducer(state, action);
    expect(cart).toBe(state);
  });
  test("rejet d'ajout d'un nouveau produit avec name = '   '", () => {
    const action = {
      type: "ADD_PRODUCT",
      payload: { id: 1, name: '   ', price: 500, category: "development" },
    };
    const cart = cartReducer(state, action);
    expect(cart).toBe(state);
  });

  test("rejet d'ajout d'un nouveau produit avec category=''", () => {
    const action = {
      type: "ADD_PRODUCT",
      payload: { id: 1, name: "ok", price: 500, category: "" },
    };
    const cart = cartReducer(state, action);
    expect(cart).toBe(state);
  });
  test("rejet d'ajout d'un nouveau produit avec category = '   '", () => {
    const action = {
      type: "ADD_PRODUCT",
      payload: { id: 1, name: "nope", price: 500, category: "   " },
    };
    const cart = cartReducer(state, action);
    expect(cart).toBe(state);
  });

  test("rejet d'ajout d'un nouveau produit avec name=null", () => {
    const action = {
      type: "ADD_PRODUCT",
      payload: { id: 1, name: null, price: 500, category: "development" },
    };
    const cart = cartReducer(state, action);
    expect(cart).toBe(state);
  });

  test("rejet d'ajout d'un nouveau produit avec name=123", () => {
    const action = {
      type: "ADD_PRODUCT",
      payload: { id: 1, name: 123, price: 500, category: "development" },
    };
    const cart = cartReducer(state, action);
    expect(cart).toBe(state);
  });

  test("rejet d'ajout d'un nouveau produit avec prix=Infinity", () => {
    const action = {
      type: "ADD_PRODUCT",
      payload: { id: 1, name: "ok", price: Infinity, category: "development" },
    };
    const cart = cartReducer(state, action);
    expect(cart).toBe(state);
  });

  test("rejet d'ajout d'un nouveau produit avec prix=NaN", () => {
    const action = {
      type: "ADD_PRODUCT",
      payload: { id: 1, name: "ok", price: NaN, category: "development" },
    };
    const cart = cartReducer(state, action);
    expect(cart).toBe(state);
  });
});
