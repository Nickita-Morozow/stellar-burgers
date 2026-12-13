import { getOrderByNumberApi } from '@api';
import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';

import type { SerializedError } from '@reduxjs/toolkit';
import type { TOrder } from '@utils-types';

type TOrderDetailsState = {
  orderData: TOrder | null;
  isLoading: boolean;
  error: SerializedError | null;
  requestId: string | null;
};

const initialState: TOrderDetailsState = {
  orderData: null,
  isLoading: false,
  error: null,
  requestId: null,
};

export const getOrderDetails = createAsyncThunk(
  'orderDetails/getOrderDetails',
  async (number: number) => {
    const response = await getOrderByNumberApi(number);

    const order = response.orders.find((item) => item.number === number);

    if (!order) {
      throw new Error('Заказ не найден');
    }

    return order;
  }
);

const orderDetailsSlice = createSlice({
  name: 'orderDetails',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(getOrderDetails.pending, (state, action) => {
        state.isLoading = true;
        state.orderData = null;
        state.error = null;
        state.requestId = action.meta.requestId;
      })
      .addCase(getOrderDetails.fulfilled, (state, action) => {
        if (state.requestId !== action.meta.requestId) return;

        state.isLoading = false;
        state.orderData = action.payload;
        state.requestId = null;
      })
      .addCase(getOrderDetails.rejected, (state, action) => {
        if (state.requestId !== action.meta.requestId) return;

        state.isLoading = false;
        state.error = action.error;
        state.requestId = null;
      });
  },
});

export default orderDetailsSlice.reducer;
