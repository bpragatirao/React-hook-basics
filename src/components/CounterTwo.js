import React, { useReducer } from 'react'

const initialState = {
    firstCounter: 0,
    secondCounter: 10
}
const reducer = (state, action) => {
    switch (action.type) {
        case 'Increment':
            return { ...state, firstCounter: state.firstCounter + action.value }
        case 'Decrement':
            return { ...state, firstCounter: state.firstCounter - action.value }
        case 'Increment2':
            return { ...state, secondCounter: state.secondCounter + action.value }
        case 'Decrement2':
            return { ...state, secondCounter: state.secondCounter - action.value }
        case 'Reset':
            return initialState
        default:
            return state
    }
}

function CounterTwo() {
    const [count, dispatch] = useReducer(reducer, initialState)

    return (
        <div>
            <div>FIRST COUNTER {count.firstCounter}</div>
            <div>SECOND COUNTER {count.secondCounter}</div>
            <button onClick={()=> dispatch({type: 'Increment', value: 1})}>Increment</button>
            <button onClick={() => dispatch({type: 'Decrement', value: 1})}>Decrement</button>
            <button onClick={() => dispatch({type: 'Reset'})}>Reset</button>
            <button onClick={()=> dispatch({type: 'Increment', value: 5})}>Increment5</button>
            <button onClick={() => dispatch({type: 'Decrement', value: 5})}>Decrement5</button>
            <div>
                <button onClick={()=> dispatch({type: 'Increment2', value: 1})}>Increment counter 2</button>
                <button onClick={() => dispatch({type: 'Decrement2', value: 1})}>Decrement counter 2</button>
            </div>
        </div>
    )
}

export default CounterTwo
