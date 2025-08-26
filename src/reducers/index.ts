import { combineReducers } from "@reduxjs/toolkit";
import authReducer from "./authSlice";
import productReducer from "./productSlice";

const combinedReducer = combineReducers({
  auth: authReducer,
  products: productReducer,
});

const rootReducer = (state, action) => {
  console.log(action)
  if (action.type === 'LOGOUT') { //We are calling this RESET, but call what you like!
    state = {};
  }
  return combinedReducer(state, action);
};


export default rootReducer;
