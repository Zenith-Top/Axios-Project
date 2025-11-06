import React from "react";
import "../View/View.css";
import { Link } from "react-router-dom";

const View = () => {
  return (
    <>
      <h2>View Student</h2>
      <Link to="/Users" className="back-btn">
        BACK
      </Link>
    </>
  );
};

export default View;
