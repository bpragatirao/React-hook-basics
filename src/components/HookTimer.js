import React, {useState, useEffect, useRef} from 'react'

function HookTimer() {
    const [Timer, setTimer] = useState(0)

    const intervalRef = useRef()

    useEffect(() => {
        intervalRef.current = setInterval(() => {
            setTimer(prevTimer => prevTimer + 1)
        }, 1000)
        return () => {
            clearInterval(intervalRef.current)
        };
    }, [])

    return (
        <div>
            Hook Timer - {Timer}
            <button onClick={() => clearInterval(intervalRef.current)}>Stop</button>
        </div>
    )
}

export default HookTimer
