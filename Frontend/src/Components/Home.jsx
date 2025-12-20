import React, { useState } from "react";
import "./Home.css";
import Behind from "./Scripting/Behind";

const Home = () => {
  const [name, setName] = useState("user");
  const [date,setDate]=useState(new Date());
  // const [not,setNot]=useState('click button to add name...')

  const username = () => {
    const newName = prompt("enter your name");
    // const notNew = "";

    if (
      newName !== ""
      // && notNew==not
    ) {
      setName(newName + " thankyou ! go forward ");
      // && setNot("")
    }
  };

  const display =()=>{
      setDate(new Date());
    };


  return (
    <div className="heading">
      <h1 className="track">Track Your Daily Routine</h1>
      <div className="director">
        <div className="foruser">
          <h2>Hi!</h2>
          <h1>{name}</h1>
          <p>
            
            click button to add name...
            <button onClick={username}>click</button>
          </p>
          {/* <h2><b>USER</b></h2> */}
          <span>How to use (check below) :</span> <br />
          <span>
            <p>
              
              "This application will help you to SCHEDULE your DAY .. <br />
              write down your day plan and change it <u>whenever you want..</u> "<br />
            </p>
          </span>
          <h4>STICK WITH YOUR PLAN</h4>
        </div>
        <div className="fortime">
          {/* <h2></h2> */}
          <p> <h4> Start your day TODAY!  </h4><h2>Check your day</h2>
          <button onClick={display}>Today's date </button> 
          {date.toDateString()} <br />
          <br />Now list your schedule
          </p>

        </div>
      </div>
      <Behind />
    </div>
  );
};

export default Home;
