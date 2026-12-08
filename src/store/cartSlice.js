import { createSlice } from "@reduxjs/toolkit";

const loadJson = (key, fallback) => {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
};

const saveJson = (key, value) => {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota errors
  }
};

const defaultOrders = [
  {
    id: "ORD-1042",
    customerName: "Emily Johnson",
    customerEmail: "emily.j@nexora.io",
    itemsCount: 3,
    total: 248.5,
    status: "Delivered",
    createdAt: "2026-12-03T10:20:00Z",
    items: [
      {
        id: 1,
        title: "Essence Mascara Lash Princess",
        price: 9.99,
        quantity: 2,
      },
      {
        id: 6,
        title: "Calvin Klein CK One",
        price: 49.99,
        quantity: 1,
      },
    ],
  },
  {
    id: "ORD-1043",
    customerName: "Liam Carter",
    customerEmail: "liam.c@nexora.io",
    itemsCount: 1,
    total: 189.99,
    status: "Processing",
    createdAt: "2026-12-06T14:45:00Z",
    items: [
      {
        id: 12,
        title: "Annibale Colombo Sofa",
        price: 189.99,
        quantity: 1,
      },
    ],
  },
];

const cartSlice = createSlice({
  name: "cart",
  initialState: {
    items: loadJson("nexora_cart", []),
    wishlist: loadJson("nexora_wishlist", []),
    orders: loadJson("nexora_orders", defaultOrders),
  },
  reducers: {
    addToCart: (state, action) => {
      const { product, quantity = 1 } = action.payload;
      const existing = state.items.find((item) => item.id === product.id);
      if (existing) {
        existing.quantity = Math.min(
          existing.quantity + quantity,
          product.stock || 99,
        );
      } else {
        state.items.push({
          id: product.id,
          title: product.title,
          price: product.price,
          discountPercentage: product.discountPercentage || 0,
          thumbnail: product.thumbnail,
          brand: product.brand || "Nexora",
          category: product.category,
          stock: product.stock || 50,
          quantity,
        });
      }
      saveJson("nexora_cart", state.items);
    },
    removeFromCart: (state, action) => {
      state.items = state.items.filter((item) => item.id !== action.payload);
      saveJson("nexora_cart", state.items);
    },
    updateQuantity: (state, action) => {
      const { id, quantity } = action.payload;
      const target = state.items.find((item) => item.id === id);
      if (!target) return;
      if (quantity <= 0) {
        state.items = state.items.filter((item) => item.id !== id);
      } else {
        target.quantity = Math.min(quantity, target.stock || 99);
      }
      saveJson("nexora_cart", state.items);
    },
    clearCart: (state) => {
      state.items = [];
      saveJson("nexora_cart", state.items);
    },
    toggleWishlist: (state, action) => {
      const product = action.payload;
      const exists = state.wishlist.some((item) => item.id === product.id);
      if (exists) {
        state.wishlist = state.wishlist.filter(
          (item) => item.id !== product.id,
        );
      } else {
        state.wishlist.push({
          id: product.id,
          title: product.title,
          price: product.price,
          thumbnail: product.thumbnail,
          category: product.category,
          rating: product.rating,
        });
      }
      saveJson("nexora_wishlist", state.wishlist);
    },
    placeOrder: (state, action) => {
      const { customerName, customerEmail, shippingAddress } = action.payload;
      if (state.items.length === 0) return;
      const total = state.items.reduce(
        (sum, item) => sum + item.price * item.quantity,
        0,
      );
      const itemsCount = state.items.reduce(
        (sum, item) => sum + item.quantity,
        0,
      );
      const newOrder = {
        id: `ORD-${Math.floor(1050 + Math.random() * 8900)}`,
        customerName,
        customerEmail,
        shippingAddress,
        itemsCount,
        total: Number(total.toFixed(2)),
        status: "Processing",
        createdAt: new Date().toISOString(),
        items: state.items.map((item) => ({
          id: item.id,
          title: item.title,
          price: item.price,
          quantity: item.quantity,
        })),
      };
      state.orders.unshift(newOrder);
      state.items = [];
      saveJson("nexora_orders", state.orders);
      saveJson("nexora_cart", state.items);
    },
    updateOrderStatus: (state, action) => {
      const { id, status } = action.payload;
      const order = state.orders.find((o) => o.id === id);
      if (order) {
        order.status = status;
        saveJson("nexora_orders", state.orders);
      }
    },
  },
});

export const {
  addToCart,
  removeFromCart,
  updateQuantity,
  clearCart,
  toggleWishlist,
  placeOrder,
  updateOrderStatus,
} = cartSlice.actions;

export default cartSlice.reducer;
