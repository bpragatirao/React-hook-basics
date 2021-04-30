import React, {useState, useEffect} from 'react'
import axios from 'axios'

function DataFetchingOne() {
    const [loading, setloading] = useState(true)
    const [error, seterror] = useState('')
    const [post, setpost] = useState({})

    useEffect(() => {
        axios.get(`https://jsonplaceholder.typicode.com/posts/1`)
        .then(res => {
            setloading(false)
            setpost(res.data)
            seterror('')
        })
        .catch(err => {
            setloading(false)
            setpost({})
            seterror('Something went wrong!')
        })
    }, [])
    return (
        <div>
            {loading ? 'loading' : post.title}
            {error ? 'error' : null}
        </div>
    )
}

export default DataFetchingOne
