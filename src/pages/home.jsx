import React from 'react';
import { useState, useEffect } from 'react';
import Counter from '../components/Counter';
import ContextChild2 from '../components/contextchild2.jsx';

function Home() {
    const [visible, setVisible] = useState(true);
    const [count, setCount] = useState(0);

    function toggleVisibility() {
        setVisible(!visible);
    }

    function counter() {
        setCount(count + 1);
    }

    return (
        <div style={{ padding: '20px' }}>
            <button onClick={toggleVisibility}>
                Toggle Visibility
            </button>

            {visible && <h1>Visible</h1>}



            <Counter />

            <button onClick={counter}>Click Me ({count})</button>
            <ContextChild2 />
        </div>
    );
}

export default Home;
