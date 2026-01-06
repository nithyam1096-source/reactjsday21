import { createSlice } from "@reduxjs/toolkit";
 
const initialState = {
  value: 0,
};
 
const counterSlice = createSlice({
  name: "counter",
  initialState,
  reducers: {
    increment: (state) => {
      state.value += 1;
    },
    decrement: (state) => {
      state.value -= 1;
    },
    reset: (state) => {
      state.value = 0;
    },
  },
});
 
// actions export
export const { increment, decrement, reset } = counterSlice.actions;
 
// reducer export
export default counterSlice.reducer;
 