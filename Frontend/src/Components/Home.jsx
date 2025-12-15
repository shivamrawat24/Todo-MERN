import React from 'react';
import './Home.css';
import Behind from './Scripting/Behind';

const Home = () => {
  return (
    <div className='heading'>
      <div className='foruser'>
        <h1>Hi</h1>
        <h2><b>USER</b></h2>
        <span>About :</span> <span><p> "This application will help you to SCHEDULE your DAY .. <br />write down your day plan and change it whenever you want.. "<br /></p></span>
        <h4>STICK WITH YOUR PLAN</h4>
        
        <Behind/>
        </div>
    </div>
  )
}

export default Home
