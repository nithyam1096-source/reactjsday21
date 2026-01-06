import { configureStore } from "@reduxjs/toolkit";
import postReducer from "../posts/postSlice";
import counterReducer from "../reducers/counterReducer";
import authReducer from "../reducers/authReducer";
import todoReducer from "../reducers/todoSlice";
const themeReducer = (state = "light", action) => {
  switch (action.type) {
    case "TOGGLE_THEME":
      return state === "light" ? "dark" : "light";
    default:
      return state;
  }
};

const store = configureStore({
  reducer: {
    posts: postReducer,
    counter: counterReducer,
    auth: authReducer,  
       todo: todoReducer,
    theme: themeReducer
  }
});

export default store;