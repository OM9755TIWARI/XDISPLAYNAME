import React, { useState } from "react";

export default function DisplayName() {
  const [lastName, setLastName] = useState("");
  const [firstName, setFirstName] = useState("");
  const [name, setName] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!firstName.trim() || !lastName.trim()) {
      return;
    }
    setName(`${firstName} ${lastName}`);  // Build full name                         // Clear error
  };

  return (
    <div>
      <h1>Full Name Display</h1>
      <form onSubmit={handleSubmit}>
        <label htmlFor="firstname">First Name: </label>
        <input
          type="text"
          value={firstName}
          id="firstname"
          onChange={(e) => setFirstName(e.target.value)}
          required
        />
        <br />
        <label htmlFor="lastname">Last Name: </label>
        <input
          type="text"
          value={lastName}
          id="lastname"
          onChange={(e) => setLastName(e.target.value)}
          required
        />
        <br />
        <button type="submit">Submit</button>
      </form>

      
      {name && <p>Full Name: {name}</p>}
    </div>
  );
}
