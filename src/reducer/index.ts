import { configureStore } from "@reduxjs/toolkit";
import authReducer from "./authSlice";
import tradeReducer from "./tradeSlice";
import userReducer from "./userSlice";
import deltaReducer from "./deltaSlice";

export const store = configureStore({
  reducer: {
    auth: authReducer,
    trade: tradeReducer,
    user: userReducer,
    delta: deltaReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
