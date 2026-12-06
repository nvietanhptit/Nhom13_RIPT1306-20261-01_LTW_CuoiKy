import { createAsyncThunk, createSlice, isAnyOf } from "@reduxjs/toolkit";
import axiosInstance from "../api/axiosInstance";

const getErrorMessage = (error) =>
  error.response?.data?.message || "Có lỗi xảy ra, vui lòng thử lại";

export const fetchMealPlan = createAsyncThunk(
  "mealPlan/fetch",
  async (_, { rejectWithValue }) => {
    try {
      const { data } = await axiosInstance.get("/meal-plan");
      return data.items;
    } catch (error) {
      return rejectWithValue(getErrorMessage(error));
    }
  },
);

export const addMealItem = createAsyncThunk(
  "mealPlan/addItem",
  async ({ day, meal, recipe }, { rejectWithValue }) => {
    try {
      const { data } = await axiosInstance.post("/meal-plan/items", {
        day,
        meal,
        recipe,
      });
      return data.items;
    } catch (error) {
      return rejectWithValue(getErrorMessage(error));
    }
  },
);

export const removeMealItem = createAsyncThunk(
  "mealPlan/removeItem",
  async ({ day, meal, recipe }, { rejectWithValue }) => {
    try {
      const { data } = await axiosInstance.delete("/meal-plan/items", {
        params: { day, meal, recipe },
      });
      return data.items;
    } catch (error) {
      return rejectWithValue(getErrorMessage(error));
    }
  },
);

const initialState = { items: [], loading: false, error: null };

const mealPlanSlice = createSlice({
  name: "mealPlan",
  initialState,
  reducers: {
    clearMealPlan: () => initialState,
    clearMealPlanError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchMealPlan.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchMealPlan.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload;
      })
      .addCase(fetchMealPlan.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addMatcher(
        isAnyOf(addMealItem.fulfilled, removeMealItem.fulfilled),
        (state, action) => {
          state.items = action.payload;
          state.error = null;
        },
      )
      .addMatcher(
        isAnyOf(addMealItem.rejected, removeMealItem.rejected),
        (state, action) => {
          state.error = action.payload;
        },
      );
  },
});

export const { clearMealPlan, clearMealPlanError } = mealPlanSlice.actions;
export default mealPlanSlice.reducer;
