import React from "react";
import { useDispatch, useSelector } from "react-redux";

export default function Count() {
  const dispatch = useDispatch();
  const count = useSelector((state) => state.count);

  return (
    <div>
      <h2>Count: {count}</h2>
      <button onClick={(e) => dispatch({ type: "Increment" })}>
        Increment
      </button>
      <button onClick={(e) => dispatch({ type: "Decrement" })}>
        Decrement
      </button>
      <button onClick={(e) => dispatch({ type: "Reset" })}>Reset</button>
    </div>
  );
}
