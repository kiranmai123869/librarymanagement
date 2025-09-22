// src/store.js
import { configureStore } from '@reduxjs/toolkit';

// Example reducer (replace with your real reducers)
const initialState = {
  user: null,
};

function userReducer(state = initialState, action) {
  switch (action.type) {
    case 'SET_USER':
      return { ...state, user: action.payload };
    default:
      return state;
  }
}

// Configure the store
const store = configureStore({
  reducer: {
    user: userReducer,
  },
});

export default store;