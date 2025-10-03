import React, { useState } from "react";
import Navbari from "./Navbari";
import Home from "./Home";
import { Routes, Route } from "react-router-dom";
import UserDetail from "./UserDetail";

function App() {
  const [searchTerm, setSearchTerm] = useState("");

  return (
    <>
      <Navbari searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
      <Routes>
        <Route path="/" element={<Home searchTerm={searchTerm} />} />
        <Route path="/user/:id" element={<UserDetail />} />
      </Routes>
    </>
  );
}

export default App;
