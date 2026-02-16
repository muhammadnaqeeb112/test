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
  }, []);  //dependency cause infinite loop
  return (
    <div>
      {data.map(item => (
        <p>{item.title}</p>
      ))}
    </div>
  );
}
export default FetchData;