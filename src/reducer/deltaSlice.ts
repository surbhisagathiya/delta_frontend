import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

interface DeltaState {
  ticker: any | null;
  positions: any[];
  openOrders: any[];
  loading: boolean;
  error: string | null;
}

const initialState: DeltaState = {
  ticker: null,
  positions: [],
  openOrders: [],
  loading: false,
  error: null,
};

// Fetch ticker
export const fetchTicker = createAsyncThunk(
  "delta/fetchTicker",
  async (symbol: string, { rejectWithValue }) => {
    try {
      const res = await axios.get(
        `/api/delta/ticker/${symbol}`,
      );
      return res.data.data;
    } catch (err: any) {
      return rejectWithValue(err.response?.data?.message || err.message);
    }
  },
);

// Fetch positions
export const fetchPositions = createAsyncThunk(
  "delta/fetchPositions",
  async (product_id: string, { rejectWithValue }) => {
    try {
      console.log(product_id);
      
      const res = await axios.get(`/api/delta/positions/${product_id}`);
      return res.data.data;
    } catch (err: any) {
      return rejectWithValue(err.response?.data?.message || err.message);
    }
  },
);

// Fetch open orders
export const fetchOpenOrders = createAsyncThunk(
  "delta/fetchOpenOrders",
  async (product_id: string, { rejectWithValue }) => {
    try {
      const res = await axios.get(`/api/delta/open-orders/${product_id}`);
      return res.data.data;
    } catch (err: any) {
      return rejectWithValue(err.response?.data?.message || err.message);
    }
  },
);

const deltaSlice = createSlice({
  name: "delta",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      // Ticker
      .addCase(fetchTicker.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchTicker.fulfilled, (state, action) => {
        state.loading = false;
        state.ticker = action.payload;
      })
      .addCase(fetchTicker.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      // Positions
      .addCase(fetchPositions.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchPositions.fulfilled, (state, action) => {
        state.loading = false;
        state.positions = action.payload;
      })
      .addCase(fetchPositions.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      // Open Orders
      .addCase(fetchOpenOrders.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchOpenOrders.fulfilled, (state, action) => {
        state.loading = false;
        state.openOrders = action.payload;
      })
      .addCase(fetchOpenOrders.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      });
  },
});

export default deltaSlice.reducer;
