import React, { useEffect, useState } from "react";

function App() {
  const [data, setData] = useState({});

  useEffect(() => {
    fetch("http://127.0.0.1:8000/api/getdata/") // your backend API endpoint
      .then((response) => response.json())
      .then((data) => setData(data))
      .catch((error) => console.log("Error:", error));
  }, []);

  return (
    <div>
      <h1>Name: {data.name}</h1>
      <p>Project: {data.project}</p>
    </div>
  );
}

export default App;
