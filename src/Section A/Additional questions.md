Closures:
Closures are the functions that remembers variable from their lexical scope ( from their outer functions)

function Counter() {
  let count = 0; 

  return function() {
    count++;
    return count;
  };
}

const counter = Counter();
console.log(counter()); 
console.log(counter()); 
console.log(counter()); 

Async and Await:
Async and await is the  method to work with asynchronous code. We use it there where we have to wait for the response. Like api calling. It makes code easier and more readable.

Example:
async function Data(){
    const response = await("dummyapi") //waits until the response is fetched
    console.log(response)
}

Promises:
Promises are also used to work with asynchronous code. In promises we use then if the response is successfully resolved and catchh  if the response is rejected. 
Example:

function fetchData(){
    fetch("dummyapi).then((message)=>
    {console.log(message)})
    .catch((error)=>
    {console.log(error)})
}

Key and props:
In react when we have to pass data from parent to child component or to upper to lower level we use props. Reacts need a unique identifer to deals them separately in that case key come to use. Basically key tells the react how to deal with that component.


Controlled Components:
Controlled components are form inputs like input, textarea, select whose values are managed by react state.


Redux Middleware:
In Redux middleware is code  where we can intercept, modify, or perform side effects with actions before they update the store.Like handling async operations. 
1. Saga
2. Thunk


Json.stringify:
Json.stringify is used to convert objects into json form.

Json.parse:
Json.parse is uded to convert json data into objects.

Event loop:
Event loop is mechanism  that handles asynchronous operations in JavaScript. There is microtasks and macrotasks in it.

Example:
console.log("A");
setTimeout(() => console.log("B"), 1000);  //macro tasks
Promise.resolve().then(() => console.log("C"));  //microtasks
console.log("D");


React Rendering Behavior
React compares the new virtual dom with the old one and updates only changed parts.
Re-renders happen when:
State or props change.
Context values change.


Mobx computed values:
Mobx has observables, acitons and observer.
Computed values are derived values that automatically update when their underlying observables change.







