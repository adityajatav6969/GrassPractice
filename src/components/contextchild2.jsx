import React from 'react'
import { useContext } from 'react';
import { Data1Context, Data2Context } from '../App.jsx';

function ContextChild2() {
    const myinfo = useContext(Data1Context);
    const myinfo2 = useContext(Data2Context);

    return (
        <div>
            <p style={{ margin: '8px 0 0', color: '#475569' }}>Hello this is my information {myinfo}</p>
            <p>Hello this is my second information {myinfo2}</p>
        </div>
    )
}

export default ContextChild2
