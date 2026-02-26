import React, { useState } from "react";

function AgeChecker() {

  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  let message = "";

  if (age !== "") {
    if (age >= 18) {
      message = "You are an Adult";
    } else {
      message = "You are a Minor";
    }
  }

  return (
    <div className="card">

      <form onSubmit={handleSubmit}>
        <div>
          <label>Name:</label><br />
          <input 
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </div>

        <div style={{ marginTop: "10px" }}>
          <label>Age:</label><br />
          <input 
            type="number"
            value={age}
            onChange={(e) => setAge(e.target.value)}
          />
        </div>

        <button style={{ marginTop: "15px" }}>
          Check
        </button>
      </form>

      {submitted && (
        <div className="result">
          <h3>Hello {name}</h3>
          <p>{message}</p>
        </div>
      )}

    </div>
  );
}

export default AgeChecker;