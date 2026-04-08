import React, { createContext, useContext, useState, useEffect } from 'react';

const StoreContext = createContext();

const API_BASE_URL = 'http://localhost:3000/api';

const MOCK_PRODUCTS = [
  {
    id: 1,
    name: "Nebula GX-9 Laptop",
    description: "RTX 5090, 64GB RAM, 2TB SSD. The ultimate gaming powerhouse.",
    price: 3499.99,
    originalPrice: 3999.99,
    image: "https://images.unsplash.com/photo-1603302576837-37561b2e2302?auto=format&fit=crop&q=80&w=800",
    stock: 5,
    category: "Laptops",
    discount: 12
  },
  {
    id: 2,
    name: "Aether X1 Mechanical Keyboard",
    description: "Optical switches, RGB per-key, aluminum frame.",
    price: 189.99,
    image: "https://images.unsplash.com/photo-1511467687858-23d96c32e4ae?auto=format&fit=crop&q=80&w=800",
    stock: 20,
    category: "Peripherals",
    discount: 0
  },
  {
    id: 3,
    name: "Vortex Pro Wireless Mouse",
    description: "26k DPI, 80g lightweight, 100h battery life.",
    price: 129.99,
    originalPrice: 149.99,
    image: "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?auto=format&fit=crop&q=80&w=800",
    stock: 0,
    category: "Peripherals",
    discount: 15
  },
  {
    id: 4,
    name: "Horizon 34\" OLED Monitor",
    description: "Ultrawide, 240Hz, 0.03ms response time.",
    price: 1199.99,
    image: "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?auto=format&fit=crop&q=80&w=800",
    stock: 8,
    category: "Monitors",
    discount: 0
  }
];

export const StoreProvider = ({ children }) => {
  const [products] = useState(MOCK_PRODUCTS);
  const [cart, setCart] = useState(() => {
    const saved = localStorage.getItem('cart');
    return saved ? JSON.parse(saved) : [];
  });
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('user');
    return saved ? JSON.parse(saved) : null;
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem('user', JSON.stringify(user));
  }, [user]);

  // Authentication Actions
  const loginUser = async (email, password) => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch(`${API_BASE_URL}/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Error al iniciar sesión');
      }

      setUser(data.user || data); // Adjust based on exact backend shape
      return { success: true };
    } catch (err) {
      setError(err.message);
      return { success: false, message: err.message };
    } finally {
      setLoading(false);
    }
  };

  const registerUser = async (username, email, password) => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch(`${API_BASE_URL}/auth/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, email, password })
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Error al registrarse');
      }

      // Automatically login after registration if desired, or just return success
      return { success: true };
    } catch (err) {
      setError(err.message);
      return { success: false, message: err.message };
    } finally {
      setLoading(false);
    }
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('user');
    // Clear token if applicable
  };

  // Cart Actions
  const addToCart = (product) => {
    if (product.stock <= 0) return;
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item => 
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
  };

  const removeFromCart = (productId) => {
    setCart(prev => prev.filter(item => item.id !== productId));
  };

  const updateQuantity = (productId, delta) => {
    setCart(prev => prev.map(item => {
      if (item.id === productId) {
        const newQty = Math.max(1, item.quantity + delta);
        return { ...item, quantity: newQty };
      }
      return item;
    }));
  };

  const cartTotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <StoreContext.Provider value={{
      products,
      cart,
      addToCart,
      removeFromCart,
      updateQuantity,
      cartTotal,
      cartCount,
      user,
      loginUser,
      registerUser,
      logout,
      loading,
      error,
      setError
    }}>
      {children}
    </StoreContext.Provider>
  );
};

export const useStore = () => useContext(StoreContext);
