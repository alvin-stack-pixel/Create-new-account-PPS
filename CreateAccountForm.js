import React, { useState } from "react";
import axios from "axios";

function CreateAccountForm() {

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [role, setRole] = useState("");
  const [pass, setPassword] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = async (e) => {
  e.preventDefault();

  if (!name || !email || !role || !pass) {
    setMessage("All field must be filled!!");
    return;
  }

  try {

    const response = await axios.put(
      "http://localhost:3001/accounts",
      {
        name: name,
        email: email,
        role: role,
        password: pass,
      }
    );

    setMessage(
      response.data.message || "Account created successfully"
    );

    setName("");
    setEmail("");
    setRole("");
    setPassword("");

  } catch (error) {

    setMessage(
      error.response?.data?.message ||
      "Error creating account"
    );

  }
};

  return (
    <div className="form-container">

      <h2>Create New Account</h2>

      <form onSubmit={handleSubmit}>

        <div>
          <label>Name</label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
        </div>

        <div>
          <label>Email</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>

        <div>
          <label>Role</label>
          <select
            value={role}
            onChange={(e) => setRole(e.target.value)}
            required
          >
            <option value="">Select Role</option>
            <option value="Admin">Admin</option>
            <option value="Staff">Staff</option>
            <option value="Manager">Manager</option>
          </select>
        </div>

        <div>
          <label>Password</label>
          <input
            type="pass"
            value={pass}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>

        <button type="submit">
          Create Account
        </button>

      </form>

      <p>{message}</p>

    </div>
  );
}

export default CreateAccountForm;