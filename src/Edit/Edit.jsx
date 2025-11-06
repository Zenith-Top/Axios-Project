import React from "react";
import { Link } from "react-router-dom";
import "../Edit/Edit.css";

const Edit = () => {
  return (
    <>
      <h2>Edit Student</h2>
      <Link to="/Users" className="back-btn">
        BACK
      </Link>
    </>
  );
};

export default Edit;
