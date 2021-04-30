import React, {useState, useEffect} from 'react'

function HookCounter1() {

    const [ count, seCount ] = useState(0)
    const [name, setName] = useState('')

    useEffect(() => {
        console.log("UseEffect update")
        document.title = `You clicked ${count} times`
    }, [count])

    return (
        <div>
            <input type="text" value={name} onChange= {event => {setName(event.target.value)}}></input>
            <button onClick={() => seCount(count +1 )}> clicked {count} times</button>
        </div>
    )
}

export default HookCounter1
