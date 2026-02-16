Debugging:
Debugging is the process to find errors in the code.

There are three types of errors. 
1: Runtime error
2: Syntax error
3: Logical error

Runtime error:
That occurs during runtime
Example:
let x = ;
console.log(x)



Syntax Error:
That occurs due to suntax
console.log("hello world"


Logical error:
Occurs by the logic of programmer.
Example:
let age;
if (age > 18)
console.log("minor")


Redux:
Redux is the state management library for react. We make a store and put all the data in it. And whenever we have to use the data we get from store.

1. Store
Holds the entire application state.
Example:

import { createStore } from 'redux';
import reducer from './reducer';

const store = createStore(reducer);

2. Actions
Plain JavaScript objects that describe what happened.
Example:

const incrementAction = {
  type: 'INCREMENT'
};

3. Reducers
Pure functions that take the current state and an action, then return a new state.


Redux vs MobX
 Redux is used for larger and complex applications
 Mob is used for samller and easy applicaions

 redux has state, action and reducer
 mobx has observable, action and oberver

 to updated state we have to use usedispatch and selector
 mobx automatically updates the ui.

 redux is used for state management
 mobx is also used for state  managment


React hooks are used to perform specific functions. We can also make custom hooks.

UseEffect is used  to perform side effects 

Example:
import React, { useEffect, useState } from "react";
function FetchData() {
  const [data, setData] = useState([]);
  const fetchData = () => {
    fetch("https://jsonplaceholder.typicode.com/posts")
      .then(res => res.json())
      .then(res => setData(res));
  };
  useEffect(() => {
    fetchData();
  }, []);  
  return (
    <div>
      {data.map(item => (
        <p>{item.title}</p>
      ))}
    </div>
  );
}
export default FetchData;


UseState is used to manage state 

Example:
import React, { useState } from 'react';
function Counter() {
  const [count, setCount] = useState(0);
  return (
    <div>
      <p>{count}</p>
      <button onClick={() => setCount(count + 1)}>Increment</button>
    </div>
  );
}
UseMemo is used to return memoized value
Example:
import { useMemo } from 'react';

function calculation({ num }) {
  const result = useMemo(() => {
    console.log('Calculating...');
    return num * 2;
  }, [num]);


UseCallback is used to return memoized function.

import React from "react";
function LargeList({ items }) {
  const handleClick = useCallback(() => {  
}, []);
  return (
    <div>
      {items.map(item => (
        <div onClick={handleClick}>
          {item}
        </div>
      ))}
    </div>
  );
}
export default LargeList;

useref:
useref is used to manipulate dom in react. It also stores the current refrence like in form.


Virtual dom:
React creates a lightweight copy of the DOM. On updates, it compares the virtual DOM with the real DOM and applies changes.
Example: Updating one list item doesn’t re-render the whole list.






 






  