import React, { useState } from "react";
function Counter() {
  const [count, setCount] = useState(0);
  function increment() {
    setCount(prev => prev + 1);  //if we use previous it doesnot give updated state 
  }
  return (
    <div>
      <h2>Counter: {count}</h2>
      <button onClick={increment}>Increase</button>
    </div>
  );
}
export default Counter;

