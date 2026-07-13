import React, { createContext, useEffect, useReducer } from "react";

export const CartContext = createContext();

const CART_STORAGE_KEY = "cartItems";

const loadInitialCartItems = () => {
  try {
    const stored = localStorage.getItem(CART_STORAGE_KEY);
    return stored ? JSON.parse(stored) : [];
  } catch (err) {
    console.error("Failed to load cart from localStorage:", err);
    return [];
  }
};

const reducer = (state, action) => {
  if (
    ["ADD_TO_CART", "INCREASE_QUANTITY", "DECREASE_QUANTITY", "REMOVE_FROM_CART"].includes(
      action.type,
    ) &&
    !action.payload
  ) {
    console.warn(`${action.type} dispatched without a payload`);
    return state;
  }

  switch (action.type) {
    case "ADD_TO_CART": {
      const existingItem = state.cartItems.find(
        (item) => item.id === action.payload.id,
      );

      const addQuantity = action.payload.quantity || 1;

      return {
        ...state,
        cartItems: existingItem
          ? state.cartItems.map((item) => {
              if (item.id === action.payload.id) {
                return { ...item, quantity: (item.quantity || 1) + addQuantity };
              }
              return item;
            })
          : [...state.cartItems, { ...action.payload, quantity: addQuantity }],
      };
    }

    case "INCREASE_QUANTITY": {
      return {
        ...state,
        cartItems: state.cartItems.map((item) =>
          item.id === action.payload.id
            ? { ...item, quantity: (item.quantity || 1) + 1 }
            : item,
        ),
      };
    }

    case "DECREASE_QUANTITY": {
      return {
        ...state,
        cartItems: state.cartItems.flatMap((item) => {
          if (item.id !== action.payload.id) return [item];

          const nextQuantity = (item.quantity || 1) - 1;
          return nextQuantity > 0
            ? [{ ...item, quantity: nextQuantity }]
            : [];
        }),
      };
    }

    case "REMOVE_FROM_CART":
      return {
        ...state,
        cartItems: state.cartItems.filter(
          (item) => item.id !== action.payload.id,
        ),
      };

    case "CLEAR_CART":
      return {
        ...state,
        cartItems: [],
      };

    default:
      return state;
  }
};

const CartContextProvider = ({ children }) => {
  const initialState = { cartItems: loadInitialCartItems() };
  const [state, dispatch] = useReducer(reducer, initialState);

  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(state.cartItems));
    } catch (err) {
      console.error("Failed to save cart to localStorage:", err);
    }
  }, [state.cartItems]);

  return (
    <CartContext.Provider value={{ state, dispatch }}>
      {children}
    </CartContext.Provider>
  );
};

export default CartContextProvider;