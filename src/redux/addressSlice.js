import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

// Fetch all addresses
export const fetchAddresses = createAsyncThunk(
  "address/fetchAddresses",
  async (token, { rejectWithValue }) => {
    try {
      const res = await axios.get("http://192.168.1.21:5000/viewaddress", {
        headers: { Authorization: `Bearer ${token}` },
      });
      return res.data;
    } catch (err) {
      return rejectWithValue("Error fetching addresses");
    }
  }
);

// Add new address
export const addAddress = createAsyncThunk(
  "address/addAddress",
  async ({ token, address }, { rejectWithValue }) => {
    try {
      const res = await axios.post(
        "http://192.168.1.21:5000/addaddress",
        address,
        { headers: { Authorization: `Bearer ${token}` } }
      );
      return res.data;
    } catch (err) {
      return rejectWithValue("Error adding address");
    }
  }
);

const addressSlice = createSlice({
  name: "address",
  initialState: { list: [], loading: false, error: null },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchAddresses.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchAddresses.fulfilled, (state, action) => {
        state.loading = false;
       state.list = action.payload.address || [];

      })
      .addCase(addAddress.fulfilled, (state, action) => {
        state.list.push(action.payload);
      });
  },
});

export default addressSlice.reducer;
