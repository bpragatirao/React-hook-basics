import React, { Component } from 'react'

class ClassCounter1 extends Component {

    constructor(props) {
        super(props)
    
        this.state = {
             count: 0,
             name: ''
        }
    }

    componentDidMount() {
        document.title = `Clicked ${this.state.count} times`
    }

    componentDidUpdate(prevProps, prevState) {
        if (prevState.count !== this.state.count){
        console.log("updating")
        document.title = `Clicked ${this.state.count} times`
        }
    }
    
    render() {
        return (
            <div>
                <input type="text" value={this.state.name} onChange={(event) => {
                    this.setState({
                        name: event.target.value
                    })
                }}></input>
                <button onClick={() => this.setState({ count: this.state.count + 1})}>clicked {this.state.count} times</button>
            </div>
        )
    }
}

export default ClassCounter1
