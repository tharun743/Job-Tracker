import React from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import Register from "./pages/Register";
import Login from "./pages/Login";
import AddJob from "./pages/Addjob";
import Dashbord from "./pages/Dashbord";
import Navbar from "./components/navbar";

function App() {
  const isLoggedIn = !!localStorage.getItem("token");

  return (
    
    <Router>
      <Navbar/>
     <Routes>
  <Route path="/" element={isLoggedIn ? <Dashbord /> : <Navigate to="/login" />} />
  <Route path="/login" element={<Login />} />
  <Route path="/register" element={<Register />} />
  <Route path="/dashbord" element={isLoggedIn ? <Dashbord /> : <Navigate to="/login" />} />
  <Route path="/add-job" element={isLoggedIn ? <AddJob /> : <Navigate to="/login" />} />
</Routes>

    </Router>
  );
}

export default App;
