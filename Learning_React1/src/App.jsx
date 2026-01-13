import React, { useState } from "react";
import "./App.css";
const App = () => {
  const [count, setCount] = useState(0);

  const increment = () => {
    console.log("count++", count);
    setCount(count+1);
  };

  return (
    <div>
      <h1>count vale is: {count}</h1>
      <button className="btn" onClick={increment}>
        press-here ++
      </button>
    </div>
  );
};

export default App;
