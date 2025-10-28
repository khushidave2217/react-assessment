import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

const API_URL = "http://localhost:5000/registrations";

// Async Thunks
export const fetchRegistrations = createAsyncThunk(
  "registrations/fetch",
  async () => {
    const res = await axios.get(API_URL);
    return res.data;
  }
);

export const createRegistration = createAsyncThunk(
  "registrations/create",
  async (registration) => {
    const res = await axios.post(API_URL, registration);
    return res.data;
  }
);

export const updateRegistrationAPI = createAsyncThunk(
  "registrations/update",
  async ({ id, registration }) => {
    const res = await axios.put(`${API_URL}/${id}`, registration);
    return res.data;
  }
);

export const deleteRegistrationAPI = createAsyncThunk(
  "registrations/delete",
  async (id) => {
    await axios.delete(`${API_URL}/${id}`);
    return id;
  }
);

// Slice
const registrationSlice = createSlice({
  name: "registrations",
  initialState: {
    registrations: [],
    loading: false,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchRegistrations.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchRegistrations.fulfilled, (state, action) => {
        state.loading = false;
        state.registrations = action.payload;
      })
      .addCase(fetchRegistrations.rejected, (state) => {
        state.loading = false;
        state.error = "Cannot fetch registrations. Make sure server is running.";
      })
      .addCase(createRegistration.fulfilled, (state, action) => {
        state.registrations.push(action.payload);
      })
      .addCase(updateRegistrationAPI.fulfilled, (state, action) => {
        const index = state.registrations.findIndex(r => r.id === action.payload.id);
        if (index !== -1) state.registrations[index] = action.payload;
      })
      .addCase(deleteRegistrationAPI.fulfilled, (state, action) => {
        state.registrations = state.registrations.filter(r => r.id !== action.payload);
      });
  },
});

export default registrationSlice.reducer;
