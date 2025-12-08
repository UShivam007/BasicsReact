import { createSlice } from '@reduxjs/toolkit'

const initialState = {
  value: [],
}

export const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    addProduct:(state,action)=>{
        state.value.push(action.payload);
    },

    removeProduct: (state,action) => {
        state.value = state.value.filter(c => c.id !== action.payload.id);
    }
    
    // increment: (state) => {
    //   state.value += 1
    // },
    // decrement: (state) => {
    //   state.value -= 1
    // },
    // incrementByAmount: (state, action) => {
    //   state.value += action.payload
    // },

  },
})

// Action creators are generated for each case reducer function
// export const { increment, decrement, incrementByAmount } = cartSlice.actions

export const { addProduct , removeProduct } = cartSlice.actions;

export default cartSlice.reducer;