import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import API from "../api/axios";

interface AccountState {
  data: any[];
  loading: boolean;
  error: string | null;
}

const initialState: AccountState = {
  data: [],
  loading: false,
  error: null,
};

export const fetchAllAccounts = createAsyncThunk(
  "accounts/fetchAllAccounts",
  async (_, { rejectWithValue }) => {
    try {
      const response = await API.get("/accounts/getAllAccounts");
      return response.data.data || [];
    } catch (err: any) {
      return rejectWithValue(err.response?.data?.message || err.message);
    }
  },
);

export const assignAccounts = createAsyncThunk(
  "accounts/assignAccounts",
  async (payload: any, { rejectWithValue }) => {
    try {
      const response = await API.post("/accounts/assignAccount", payload);
      return response.data.data;
    } catch (err: any) {
      return rejectWithValue(err.response?.data?.message || err.message);
    }
  },
);


export const unAssignAccounts = createAsyncThunk(
  "accounts/unAssignAccount",
  async (payload: any, { rejectWithValue }) => {
    try {
      const response = await API.post("/accounts/unAssignAccount", payload);
      return response.data.data;
    } catch (err: any) {
      return rejectWithValue(err.response?.data?.message || err.message);
    }
  },
);

const accountSlice = createSlice({
  name: "accounts",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchAllAccounts.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchAllAccounts.fulfilled, (state, action) => {
        state.loading = false;
        state.data = action.payload;
      })
      .addCase(fetchAllAccounts.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })

      // Assign accounts
      .addCase(assignAccounts.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(assignAccounts.fulfilled, (state, action) => {
        state.loading = false;
        const updatedAccount = action.payload;
        // Remove the assigned account from global list
        state.data = state.data.filter((acc) => acc._id !== updatedAccount._id);
      })
      .addCase(assignAccounts.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      });
  },
});

export default accountSlice.reducer;
