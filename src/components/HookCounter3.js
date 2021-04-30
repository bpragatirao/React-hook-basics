import React, {useState} from 'react'

function HookCounter3() {

    const [ name, setName ] = useState({firstName: '', lastName: ''})
    return (
        <div>
            <form>
                <div>
                    <input type="text" value={name.firstName} onChange={event => setName({ ...name, firstName: event.target.value})}></input>
                    <h2>Your first name is - {name.firstName}</h2>
                </div>
                <div>
                    <input type="text" value={name.lastName} onChange={event => setName({ ...name, lastName: event.target.value})}></input>
                    <h2>Your last name is - {name.lastName}</h2>
                </div>
                <h2>{JSON.stringify(name)}</h2>
            </form>
        </div>
    )
}

export default HookCounter3
