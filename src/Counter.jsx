import React, {useState} from 'react';

function Counter(){
    const[count, setCount] = useState(0);
    const increment = () => {
        //Takes the PENDING state to calculate NEXT state.
        //React puts your updater function in a queue(wating in line).
        //During the enxt render, it will call them in the same order.
        setCount(c => c + 1);
        setCount(c => c + 1);
        setCount(c => c + 1);
    }
    const decrement = () => {
        setCount(c => c - 1);
        setCount(c => c - 1);
        setCount(c => c - 1);
    }
    const reset = () => {
        setCount(0);
    }

    return(
        <div className='counter-container'>
            <p className='count-display'>{count}</p>
            <button className='counter-btn' onClick={decrement}>-</button>
            <button className='counter-btn' onClick={reset}>0</button>
            <button className='counter-btn' onClick={increment}>+</button>
        </div>
    );
}

export default Counter