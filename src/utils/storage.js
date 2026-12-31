
import db from '../data/db.json';

// Get products from LocalStorage or initial db.json
export const getProducts = () => {
    const savedProducts = localStorage.getItem('products');

    return savedProducts
        ? JSON.parse(savedProducts)
        : db.products;
};

// Save products in LocalStorage
export const saveProducts = (products) => {
    localStorage.setItem(
        'products',
        JSON.stringify(products)
    );
};

// Get registered users
export const getUsers = () => {
    const savedUsers = localStorage.getItem('users');

    return savedUsers
        ? JSON.parse(savedUsers)
        : db.users;
};

// Get orders
export const getOrders = () => {
    return JSON.parse(
        localStorage.getItem('orders') || '[]'
    );
};

// Save orders
export const saveOrders = (orders) => {
    localStorage.setItem(
        'orders',
        JSON.stringify(orders)
    );
};
