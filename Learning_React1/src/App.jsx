import React, { useState } from "react";
import "./App.css";

const App = () => {
  const [count, setCount] = useState(0);

  const increment = () => {
    console.log("count++", count);
    setCount(count + 1);
  };

  const decrement = () => {
    console.log("count++", count);
    if (count < 1) {
      return alert("count not be negative");
    }
    setCount(count - 1);
  };
  return (
    <div>
      <h1>count vale is: {count}</h1>
      <button className="btn" onClick={increment}>
        Increment
      </button>
      <button className="btn" onClick={decrement}>
        Decrement
      </button>
    </div>
  );
};

export default App;
