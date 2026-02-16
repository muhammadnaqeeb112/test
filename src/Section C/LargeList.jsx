import React from "react";
function LargeList({ items }) {
  const handleClick = useCallback(() => {  //prevents function creation on every render.
  console.log("clicked");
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