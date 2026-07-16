import React, { useState } from 'react';

const ColorSwitcher = () => {
  // Yeh humara state hai jo color yaad rakhega
  const [color, setColor] = useState('white');

  return (
    // Pura page cover karne ke liye div ka height 100vh rakha hai 
    // Aur background color state se bind kiya hai
    <div style={{ backgroundColor: color, height: '100vh', padding: '20px' }}>
      
      <h1>Current Color: {color}</h1>
      
      {/* Buttons ko bottom me fixed rakhne ke liye ek simple div */}
      <div style={{ position: 'fixed', bottom: '20px' }}>
        
        {/* Simple raw HTML buttons, click karne par state update ho jayegi */}
        <button onClick={() => setColor('red')}>Red</button>
        <button onClick={() => setColor('blue')}>Blue</button>
        <button onClick={() => setColor('green')}>Green</button>
        <button onClick={() => setColor('yellow')}>Yellow</button>

      </div>
                                                                 
    </div>
  );
};

export default ColorSwitcher;
