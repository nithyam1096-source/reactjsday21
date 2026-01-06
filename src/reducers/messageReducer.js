export default function messageReducer(state = "Hello Redux", action) {
  if (action.type === "SET_MESSAGE") return action.payload;
  return state;
}