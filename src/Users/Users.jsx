import React, { useEffect, useState } from "react";
import "../Users/Users.css";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";

const Users = () => {
  const [students, setStudents] = useState([]);
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchStudents = async () => {
      try {
        setLoading(true);
        const res = await axios.get("http://localhost:3700/students");
        console.log(res.data);
        setStudents(res.data);
        setLoading(false);
      } catch (error) {
        console.error(error);
        setError(error);
        setLoading(false);
      }
    };
    fetchStudents();
  }, []);

  return (
    <>
      <div className="table-con">
        <div className="table">
          <div className="table-header">
            <p>Students</p>
            <Link to="/addStudent" className="add-new">
              Add Student
            </Link>
          </div>
        </div>

        <div className="table-section">
          <table>
            <thead>
              <tr>
                <th>S. No</th>
                <th>Name</th>
                <th>Email</th>
                <th>Course</th>
                <th>Rank</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {students.length > 0 ? (
                students.map((student) => (
                  <tr key={student.id}>
                    <td>{student.id}</td>
                    <td>{student.name}</td>
                    <td>{student.email}</td>
                    <td>{student.course}</td>
                    <td>{student.rank}</td>
                    <td align="center">
                      <button
                        className="action-btn"
                        onClick={() => navigate(`/viewStudent/${student.id}`)}
                      >
                        View
                      </button>
                      <button
                        className="action-btn"
                        onClick={() => navigate(`/editStudent/${student.id}`)}
                      >
                        Edit
                      </button>
                      <button
                        className="action-btn"
                        onClick={() => navigate(`/deleteStudent/${student.id}`)}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={6} align="center">
                    <h2>No Users Found</h2>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
};

export default Users;
