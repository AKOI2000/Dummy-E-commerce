import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  cart: [],
};

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    addItem(state, action) {
      state.cart.push(action.payload);
    },
    deleteItem(state, action) {
      state.cart = state.cart.filter((item) => item.pizzaId !== action.payload);
    },
    clearCart(state) {
      state.cart = [];
    },
    decreaseQty(state, action) {
      const item = state.cart.find((item) => item.pizzaId === action.payload);

      item.quantity = item.quantity - 1;
      item.totalPrice = item.quantity * item.unitPrice;

      if (item.quantity === 0) cartSlice.caseReducers.deleteItem(state, action);
    },
    increaseQty(state, action) {
      const item = state.cart.find((item) => item.pizzaId === action.payload);

      item.quantity = item.quantity + 1;
      item.totalPrice = item.quantity * item.unitPrice;
    },
  },
});

export const { addItem, deleteItem, clearCart, decreaseQty, increaseQty } =
  cartSlice.actions;
export default cartSlice.reducer;
