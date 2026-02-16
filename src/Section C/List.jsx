import React from "react";
function List({ items }) {
  return (
    <ul>
      {items.map(item => (
        <li key={item.id}>{item.name}</li>  //list needs unique key 
      ))}
    </ul>
  );
}
export default List;