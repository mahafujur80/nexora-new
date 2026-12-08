import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

const BASE_URL = "https://dummyjson.com/products";

export const fetchProducts = createAsyncThunk(
  "products/fetchProducts",
  async ({ limit = 100, skip = 0 } = {}, { rejectWithValue }) => {
    try {
      const res = await fetch(`${BASE_URL}?limit=${limit}&skip=${skip}`);
      if (!res.ok) throw new Error("Failed to fetch products");
      const data = await res.json();
      return data.products || [];
    } catch (err) {
      return rejectWithValue(err.message || "Unable to load products");
    }
  },
);

export const fetchCategories = createAsyncThunk(
  "products/fetchCategories",
  async (_, { rejectWithValue }) => {
    try {
      const res = await fetch(`${BASE_URL}/categories`);
      if (!res.ok) throw new Error("Failed to fetch categories");
      const data = await res.json();
      return data;
    } catch (err) {
      return rejectWithValue(err.message || "Unable to load categories");
    }
  },
);

export const fetchProductById = createAsyncThunk(
  "products/fetchProductById",
  async (id, { getState, rejectWithValue }) => {
    const numericId = Number(id);
    const localMatch = getState().products.items.find(
      (item) => item.id === numericId,
    );
    if (localMatch && localMatch.isLocal) {
      return localMatch;
    }
    try {
      const res = await fetch(`${BASE_URL}/${id}`);
      if (!res.ok) {
        if (localMatch) return localMatch;
        throw new Error("Product not found");
      }
      const data = await res.json();
      return data;
    } catch (err) {
      if (localMatch) return localMatch;
      return rejectWithValue(err.message || "Unable to load product details");
    }
  },
);

export const createProduct = createAsyncThunk(
  "products/createProduct",
  async (payload, { rejectWithValue }) => {
    try {
      const res = await fetch(`${BASE_URL}/add`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!res.ok) throw new Error("Failed to create product");
      const data = await res.json();
      return {
        ...payload,
        ...data,
        id: Date.now(),
        isLocal: true,
        rating: payload.rating ?? 4.8,
        discountPercentage: payload.discountPercentage ?? 10,
        images: payload.images?.length
          ? payload.images
          : [payload.thumbnail || "https://dummyjson.com/image/400x400"],
        reviews: [],
      };
    } catch (err) {
      return rejectWithValue(err.message || "Failed to add product");
    }
  },
);

export const updateProduct = createAsyncThunk(
  "products/updateProduct",
  async ({ id, updates }, { getState, rejectWithValue }) => {
    const existing = getState().products.items.find((p) => p.id === id);
    if (existing?.isLocal) {
      return { ...existing, ...updates };
    }
    try {
      const res = await fetch(`${BASE_URL}/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(updates),
      });
      if (!res.ok) throw new Error("Failed to update product");
      const data = await res.json();
      return { ...existing, ...data, ...updates, id };
    } catch (err) {
      return rejectWithValue(err.message || "Failed to update product");
    }
  },
);

export const deleteProduct = createAsyncThunk(
  "products/deleteProduct",
  async (id, { getState, rejectWithValue }) => {
    const existing = getState().products.items.find((p) => p.id === id);
    if (existing?.isLocal) {
      return id;
    }
    try {
      const res = await fetch(`${BASE_URL}/${id}`, {
        method: "DELETE",
      });
      if (!res.ok) throw new Error("Failed to delete product");
      return id;
    } catch (err) {
      return rejectWithValue(err.message || "Failed to delete product");
    }
  },
);

const productsSlice = createSlice({
  name: "products",
  initialState: {
    items: [],
    categories: [],
    selectedProduct: null,
    status: "idle",
    detailStatus: "idle",
    mutationStatus: "idle",
    error: null,
    detailError: null,
    searchQuery: "",
    selectedCategory: "all",
    sortBy: "default",
  },
  reducers: {
    setSearchQuery: (state, action) => {
      state.searchQuery = action.payload;
    },
    setSelectedCategory: (state, action) => {
      state.selectedCategory = action.payload;
    },
    setSortBy: (state, action) => {
      state.sortBy = action.payload;
    },
    resetFilters: (state) => {
      state.searchQuery = "";
      state.selectedCategory = "all";
      state.sortBy = "default";
    },
    clearSelectedProduct: (state) => {
      state.selectedProduct = null;
      state.detailStatus = "idle";
      state.detailError = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchProducts.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })
      .addCase(fetchProducts.fulfilled, (state, action) => {
        state.status = "succeeded";
        const localItems = state.items.filter((item) => item.isLocal);
        state.items = [...localItems, ...action.payload];
      })
      .addCase(fetchProducts.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.payload;
      })
      .addCase(fetchCategories.fulfilled, (state, action) => {
        state.categories = action.payload;
      })
      .addCase(fetchProductById.pending, (state) => {
        state.detailStatus = "loading";
        state.detailError = null;
      })
      .addCase(fetchProductById.fulfilled, (state, action) => {
        state.detailStatus = "succeeded";
        state.selectedProduct = action.payload;
      })
      .addCase(fetchProductById.rejected, (state, action) => {
        state.detailStatus = "failed";
        state.detailError = action.payload;
      })
      .addCase(createProduct.pending, (state) => {
        state.mutationStatus = "loading";
      })
      .addCase(createProduct.fulfilled, (state, action) => {
        state.mutationStatus = "succeeded";
        state.items.unshift(action.payload);
      })
      .addCase(createProduct.rejected, (state) => {
        state.mutationStatus = "failed";
      })
      .addCase(updateProduct.fulfilled, (state, action) => {
        const index = state.items.findIndex((p) => p.id === action.payload.id);
        if (index !== -1) {
          state.items[index] = action.payload;
        }
        if (state.selectedProduct?.id === action.payload.id) {
          state.selectedProduct = action.payload;
        }
      })
      .addCase(deleteProduct.fulfilled, (state, action) => {
        state.items = state.items.filter((p) => p.id !== action.payload);
      });
  },
});

export const {
  setSearchQuery,
  setSelectedCategory,
  setSortBy,
  resetFilters,
  clearSelectedProduct,
} = productsSlice.actions;

export default productsSlice.reducer;
