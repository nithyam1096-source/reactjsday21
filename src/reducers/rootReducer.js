import { combineReducers } from "redux";
import counterReducer from "./counterReducer";
import authReducer from "./authReducer";
import todoReducer from "./todoReducer";
import themeReducer from "./themeReducer";
import messageReducer from "./messageReducer";

const rootReducer = combineReducers({
  counter: counterReducer,
  auth: authReducer,
  todos: todoReducer,
  theme: themeReducer,
  message: messageReducer
});

export default rootReducer;