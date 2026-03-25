import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import API from "../api/axios";

interface SettingsState {
  data: any | null;
  loading?: boolean;
  error?: string | null;
}

const initialState: SettingsState = {
  data: null,
  loading: false,
  error: null,
};

//fetch leverage data
export const fetchLeverageData = createAsyncThunk(
  "settings/fetchLeverage",
  async (_, { rejectWithValue }) => {
    try {
      const response = await API.get("/settings/getLeverage");
      return response.data;
    } catch (err: any) {
      return rejectWithValue(err.response?.data?.message || err.message);
    }
  },
);

//edit leverage
export const updateLeverageData = createAsyncThunk(
  "settings/updateLeverage",
  async (newLeverage: number, { rejectWithValue }) => {
    try {
      const response = await API.put("/settings/updateLeverage", {
        leverage: newLeverage,
      });
      return response.data;
    } catch (err: any) {
      return rejectWithValue(err.response?.data?.message || err.message);
    }
  },
);

const settingsSlice = createSlice({
  name: "settings",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchLeverageData.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchLeverageData.fulfilled, (state, action) => {
        state.loading = false;
        state.data = action.payload;
      })
      .addCase(fetchLeverageData.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      .addCase(updateLeverageData.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(updateLeverageData.fulfilled, (state, action) => {
        state.loading = false;
        state.data = action.payload;
      })
      .addCase(updateLeverageData.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      });
  },
});

export default settingsSlice.reducer;
