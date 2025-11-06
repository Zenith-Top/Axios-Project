import React from "react";
import { Link } from "react-router-dom";
import "../Landing/Landing.css";

const Home = () => {
  return (
    <div className="landingcon">
      <div className="landingcard">
        <div className="landingimg"></div>

        <div className="text">
          <h1>Welcome to Code/Acc </h1>

          <p className="subtitile">The top online software development class</p>

          <button type="submit" className="btns">
            <Link to="/Login" className="btn1">Login </Link>
          </button>

          <button type="submit" className="btns">
            <Link to="/Register" className="btn2s">Sign Up</Link>
          </button>
        </div>
      </div>
    </div>
  );
};

export default Home;
