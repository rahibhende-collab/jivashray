import React, { createContext, useState, useEffect } from 'react';
import { toast } from 'react-toastify';

export const CartContext = createContext();

export const CartProvider = ({ children }) => {
    const [cart, setCart] = useState([]);

    useEffect(() => {
        const savedCart = localStorage.getItem('cart');
        if (savedCart) {
            setCart(JSON.parse(savedCart));
        }
    }, []);

    useEffect(() => {
        try {
            // Strip out large image data to prevent QuotaExceededError
            const minimalCart = cart.map(item => ({
                animalId: item.animalId,
                name: item.name,
                price: item.price,
                quantity: item.quantity
                // explicitly omitting 'image' to keep storage size very small
            }));
            localStorage.setItem('cart', JSON.stringify(minimalCart));
        } catch (error) {
            console.error('Error saving cart to localStorage:', error);
            if (error.name === 'QuotaExceededError' || error.message.includes('quota')) {
                toast.error("Browser storage is full. Cart cannot be saved properly.");
                // Safely clear old invalid cart data to recover space
                localStorage.removeItem('cart');
            }
        }
    }, [cart]);

    const addToCart = (product, quantity) => {
        setCart((prevCart) => {
            const existingItem = prevCart.find((item) => item.animalId === product.animalId);
            if (existingItem) {
                return prevCart.map((item) =>
                    item.animalId === product.animalId
                        ? { ...item, quantity: item.quantity + quantity }
                        : item
                );
            } else {
                return [...prevCart, { ...product, quantity }];
            }
        });
    };

    const updateQuantity = (animalId, newQuantity) => {
        setCart((prevCart) =>
            prevCart.map((item) =>
                item.animalId === animalId ? { ...item, quantity: newQuantity } : item
            )
        );
    };

    const removeFromCart = (animalId) => {
        setCart((prevCart) => prevCart.filter((item) => item.animalId !== animalId));
    };

    const clearCart = () => {
        setCart([]);
    };

    const getCartTotal = () => {
        return cart.reduce((total, item) => total + item.price * item.quantity, 0);
    };

    return (
        <CartContext.Provider
            value={{
                cart,
                addToCart,
                updateQuantity,
                removeFromCart,
                clearCart,
                getCartTotal,
            }}
        >
            {children}
        </CartContext.Provider>
    );
};
