// import React, { Component } from 'react'
// import ComponentF from './ComponentF'

// class ComponentE extends Component {
//     render() {
//         return (
//             <div>
//                 <ComponentF></ComponentF>
//             </div>
//         )
//     }
// }

// export default ComponentE

import React, {useContext} from 'react'
import {UserContext, ChannelContext} from '../App'

function ComponentE() {

    const user = useContext(UserContext)
    const channel = useContext(ChannelContext)

    return (
        <div>
           {user} - {channel} 
        </div>
    )
}

export default ComponentE
