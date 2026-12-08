import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

const loadAuth = () => {
  try {
    const raw = localStorage.getItem("nexora_auth");
    return raw ? JSON.parse(raw) : { user: null, token: null };
  } catch {
    return { user: null, token: null };
  }
};

const saveAuth = (data) => {
  try {
    localStorage.setItem("nexora_auth", JSON.stringify(data));
  } catch {
    // Ignore storage errors
  }
};

export const loginUser = createAsyncThunk(
  "auth/loginUser",
  async ({ email, password, username }, { rejectWithValue }) => {
    try {
      // Try DummyJSON auth when username or emilys credentials are used
      if (username) {
        const res = await fetch("https://dummyjson.com/auth/login", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            username,
            password,
            expiresInMins: 60,
          }),
        });
        if (res.ok) {
          const data = await res.json();
          const user = {
            id: data.id,
            name: `${data.firstName} ${data.lastName}`.trim(),
            email: data.email || `${data.username}@nexora.com`,
            username: data.username,
            avatar: data.image,
            role: "Admin",
          };
          saveAuth({ user, token: data.accessToken });
          return { user, token: data.accessToken };
        }
      }

      // Standard local demo authentication for any valid email & password
      if (!email || !password || password.length < 4) {
        throw new Error("Please enter a valid email and password (4+ chars).");
      }

      const displayName = email.split("@")[0].replace(/[._-]/g, " ");
      const formattedName = displayName
        .split(" ")
        .filter(Boolean)
        .map((w) => w[0].toUpperCase() + w.slice(1))
        .join(" ");

      const user = {
        id: Date.now(),
        name: formattedName || "Alex Morgan",
        email,
        username: email.split("@")[0],
        avatar: "https://dummyjson.com/icon/emilys/128",
        role: "Admin",
      };
      const token = `nexora-jwt-${btoa(email).slice(0, 16)}`;
      saveAuth({ user, token });
      return { user, token };
    } catch (err) {
      return rejectWithValue(err.message || "Sign in failed");
    }
  },
);

const initialStored = loadAuth();

const authSlice = createSlice({
  name: "auth",
  initialState: {
    user: initialStored.user,
    token: initialStored.token,
    isAuthenticated: Boolean(initialStored.token && initialStored.user),
    status: "idle",
    error: null,
  },
  reducers: {
    registerUser: (state, action) => {
      const { name, email } = action.payload;
      const user = {
        id: Date.now(),
        name,
        email,
        username: email.split("@")[0],
        avatar: "https://dummyjson.com/icon/emilys/128",
        role: "Customer",
      };
      const token = `nexora-jwt-${Date.now()}`;
      state.user = user;
      state.token = token;
      state.isAuthenticated = true;
      state.error = null;
      saveAuth({ user, token });
    },
    logout: (state) => {
      state.user = null;
      state.token = null;
      state.isAuthenticated = false;
      state.error = null;
      localStorage.removeItem("nexora_auth");
    },
    updateProfile: (state, action) => {
      if (!state.user) return;
      state.user = { ...state.user, ...action.payload };
      saveAuth({ user: state.user, token: state.token });
    },
    clearAuthError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(loginUser.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })
      .addCase(loginUser.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.user = action.payload.user;
        state.token = action.payload.token;
        state.isAuthenticated = true;
      })
      .addCase(loginUser.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.payload;
      });
  },
});

export const { registerUser, logout, updateProfile, clearAuthError } =
  authSlice.actions;

export default authSlice.reducer;
