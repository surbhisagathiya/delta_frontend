import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  orders: [] as any[],
  marketData: [],
};

const tradeSlice = createSlice({
  name: "trade",
  initialState,
  reducers: {
    setMarketData: (state, action) => {
      state.marketData = action.payload;
    },
    addOrder: (state, action) => {
      state.orders.push(action.payload);
    },
  },
});

export const { setMarketData, addOrder } = tradeSlice.actions;
export default tradeSlice.reducer;