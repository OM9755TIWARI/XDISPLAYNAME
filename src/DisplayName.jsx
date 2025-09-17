import React, { useState } from "react";

export default function DisplayName(){
    const [lastName, setLastName] = useState("");
    const [firstName, setFirstName] = useState("");
    const [name, setName] = useState("");
    const [error, setError] = useState("");

    const handleChange = (e) => {
        e.preventDefault();
        if(!firstName || !lastName){
            setError("Both fields are required.");
            return;
        }
        setName(`${firstName} ${lastName}`);
        setError("");
    }

    return (
        <div>
            <h1>Full Name Display</h1>
            <form onSubmit={handleChange}>
                <label htmlFor="firstname">First Name : </label>
                <input type="text" value={firstName} id = "firstname" onChange={(e) => setFirstName(e.target.value)} required />
                <br/>
                <label htmlFor="lastname">Last Name : </label>
                <input type="text" value={lastName} id = "lastname" onChange={((e) => setLastName(e.target.value))} required />
                <br/>
                <button type="submit">Submit</button>
            </form>
            {error && <p style={{color: "red"}}>{error}</p>}
            {name && <p>Full Name : {name}</p>}
        </div>
    )
}