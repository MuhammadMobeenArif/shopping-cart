// import { createSlice } from '@reduxjs/toolkit'

// const initialState = JSON.parse(localStorage.getItem('cart')) ?? [];
// console.log(initialState)


//  const cartSlice = createSlice({
//     name: 'cart',
//     initialState,
//     reducers: {
//         addToCart(state, action) {
//             state.push(action.payload)
//         },
//         deleteFromCart(state, action) {
//             return state.filter(item => item.id != action.payload.id);
//         },
//         incrementQuantity: (state, action) => {
//             state = state.map(item => {
//                 if (item.id === action.payload) {
//                     item.quantity++;
//                 }
//                 return item;
//             });
//         },
//         decrementQuantity: (state, action) => {
//             state = state.map(item => {
//                 if (item.quantity !== 1) {
//                     if (item.id === action.payload) {
//                         item.quantity--;
//                     }
//                 }
//                 return item;

//             })
//         },
//     },
// })

// // Action creators are generated for each case reducer function
// export const { addToCart, deleteFromCart, incrementQuantity, decrementQuantity } = cartSlice.actions

// export default cartSlice.reducer
import { createSlice } from "@reduxjs/toolkit";

const initialState = JSON.parse(localStorage.getItem("cart")) || [];

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {

    // ✅ ADD TO CART (duplicate bhi handle karega)
    addToCart(state, action) {
      const itemIndex = state.findIndex(
        item => item.id === action.payload.id
      );

      if (itemIndex >= 0) {
        state[itemIndex].quantity += 1;
      } else {
        state.push({ ...action.payload, quantity: 1 });
      }
    },

    // ✅ DELETE
    deleteFromCart(state, action) {
      return state.filter(item => item.id !== action.payload.id);
    },

    // ✅ INCREMENT
    incrementQuantity(state, action) {
      const item = state.find(item => item.id === action.payload);
      if (item) {
        item.quantity += 1;
      }
    },

    // ✅ DECREMENT
    decrementQuantity(state, action) {
      const item = state.find(item => item.id === action.payload);
      if (item && item.quantity > 1) {
        item.quantity -= 1;
      }
    },
  },
});

export const {
  addToCart,
  deleteFromCart,
  incrementQuantity,
  decrementQuantity
} = cartSlice.actions;

export default cartSlice.reducer;
