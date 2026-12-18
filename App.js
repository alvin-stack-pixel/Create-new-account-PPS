import React from "react";

import Navbar from "./Navbar";
import CreateAccountForm from "./CreateAccountForm";

import "./App.css";

function App() {

  return (
    <div className="App">

      <Navbar />

      <main>
        <h1>Account Management System</h1>

        <CreateAccountForm />
      </main>

    </div>
  );
}

export default App;