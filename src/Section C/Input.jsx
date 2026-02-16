import React from "react";
function Input({ name }) {
  return (
    <div>
      <input value={name} onChange={}/>  //when we use form and inputs in react it uses onchange.
    </div>
  );
}
export default Input;