import React, { useState } from 'react';
import './Counter.css';

function Counter() {
  // Defining states for form inputs
  const [userName, setUserName] = useState('');
  const [userEmail, setUserEmail] = useState('');
  const [userNumber, setUserNumber] = useState('');
  const [userPassword, setUserPassword] = useState('');

  // Handle form submission
  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Form Data Submitted:", {
      userName,
      userEmail,
      userNumber,
      userPassword
    });
    alert(`Registration Successful for ${userName}!`);
    // Clear inputs
    setUserName('');
    setUserEmail('');
    setUserNumber('');
    setUserPassword('');
  };

  return (
    <form onSubmit={handleSubmit}>
      <div className="counter-form-wrapper">
        <div className="counter-form-title">
          <h2>Registration Form</h2>
        </div>

        <div className="counter-form-fields">
          <input 
            placeholder="Your Name" 
            value={userName} 
            onChange={(e) => setUserName(e.target.value)} 
            required 
          />
          <input 
            placeholder="Your Email" 
            type="email"
            value={userEmail} 
            onChange={(e) => setUserEmail(e.target.value)} 
            required 
          />
          <input 
            placeholder="Your Number" 
            type="tel"
            value={userNumber} 
            onChange={(e) => setUserNumber(e.target.value)} 
            required 
          />
          <input 
            placeholder="Your Password" 
            type="password"
            value={userPassword} 
            onChange={(e) => setUserPassword(e.target.value)} 
            required 
          />
          <button type="submit">Register</button>
        </div>
      </div>
    </form>
  );
}

export default Counter;
