import React from "react";
import "../Home/Home.css";

const Home = () => {
  return (
    <>
      <div className="homecon">
        <div className="homecard">
          <h3 className="welcome">Get started</h3>

          <div className="exercises">
            <div className="box">
              <div className="title">
                <p>Classes</p>
              </div>
              <button className="btn">Choose a class</button>
            </div>

            <div className="box">
              <div className="title">
                <p>Exercises</p>
              </div>
              <button className="btn">Do an exercise</button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Home;
