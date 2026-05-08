import React, { useState } from "react";
function LiveForm() {
  const [name, setName] = useState(""); 

  return (
    <div>
      <h1>Live Input Form</h1>
      <input
        type="text"
        placeholder="Enter your name"/>
      <p>Hellooo {name}</p>
    </div>
  );
}
export default LiveForm; 
