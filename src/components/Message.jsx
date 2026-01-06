import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { setMessage } from "../actions/messageActions";

const Message = () => {
  const message = useSelector(state => state.message);
  const dispatch = useDispatch();

  return (
    <div>
      <h3>{message}</h3>
      <button onClick={() => dispatch(setMessage("Redux is Awesome!"))}>
        Change Message
      </button>
    </div>
  );
};

export default Message;