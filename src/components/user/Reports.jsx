import { useRef, useState, useReducer, useEffect } from "react";
import { Button } from "@mui/material";

const initialState = {
  count: 0,
  todo: [],
};

const reducer = (state, action) => {
  switch (action.type) {
    case "INCREMENT":
      return { ...state, count: state.count + 1 };
    default:
      return state;
  }
};

const Reports = () => {
  const buttonRef = useRef(0);
  const [count, setCount] = useState(0);

  const btnClick = () => {
    setCount((current) => current + 1);
    buttonRef.current++;
    console.log(buttonRef.current);
  };
  const [state, dispatch] = useReducer(reducer, initialState);

  const btnClickReducer = () => {
    console.log(state);
    dispatch({ type: "INCREMENT" });
  };

  useEffect(() => {
    console.log(state);
  }, [state]);

  return (
    <>
      <div>Reports</div>
      <Button variant="primary" onClick={btnClick}>
        Increment
      </Button>

      <Button variant="primary" onClick={btnClickReducer}>
        Increment
      </Button>

      <p>Count:{count}</p>
      <p>Count:{state.count}</p>
    </>
  );
};

export default Reports;
