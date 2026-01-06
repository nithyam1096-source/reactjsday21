import React from "react";
import { useSelector, useDispatch } from "react-redux";

const Auth = () => {
  const isLoggedIn = useSelector(state => state.auth.isLoggedIn);
  const dispatch = useDispatch();

  return (
    <div>
      <h2>{isLoggedIn ? "Logged In" : "Logged Out"}</h2>
      <button onClick={() => dispatch({ type: "LOGIN" })}>Login</button>
      <button onClick={() => dispatch({ type: "LOGOUT" })}>Logout</button>
    </div>
  );
};

export default Auth;