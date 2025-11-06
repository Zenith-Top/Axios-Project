import React from "react";
import "../Add/Add.css";
import { Link } from "react-router-dom";

const Add = () => {
  return (
    <>
      <h2>Add Student</h2>
      <Link to="/Users" className="back-btn">
        BACK
      </Link>
    </>
  );
};

export default Add;
