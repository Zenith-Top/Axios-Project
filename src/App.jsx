import { useState } from "react";
import { Routes, Route } from "react-router-dom";
import "./App.css";
import Landing from "./Landing/Landing";
import Home from "./Home/Home";
import Login from "./Login/Login";
import Register from "./Register/Register";
import Nav from "./Nav/Nav";
import Users from "./Users/Users";
import Add from "./Add/Add";
import View from "./View/View";
import Edit from "./Edit/Edit";

function App() {
  return (
    <>
      <Nav />
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/Home" element={<Home />} />
        <Route path="/Login" element={<Login />} />
        <Route path="/Register" element={<Register />} />
        <Route path="/Users" element={<Users />} />
        <Route path="/addStudent" element={<Add />} />
        <Route path="/viewStudent/:id" element={<View />} />
        <Route path="/editStudent/:id" element={<Edit />} />
        {/* <Route path="/deleteStudent/id" element={<Add />} /> */}
      </Routes>

      <footer className="footer">
        <p>&copy; All Rights Reserved, Zephyr Inc. 2025</p>
      </footer>
    </>
  );
}

export default App;
