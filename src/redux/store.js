
import { configureStore } from '@reduxjs/toolkit';
import cartReducer from './cartSlice';

export const store = configureStore({
    reducer: {
        cart: cartReducer
    }
});

// Save cart changes in LocalStorage
store.subscribe(() => {
    const cartItems = store.getState().cart.items;

    localStorage.setItem(
        'cartItems',
        JSON.stringify(cartItems)
    );
});
