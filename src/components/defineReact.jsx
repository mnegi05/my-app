/**
 * Define a component that renders the following output
 * What is React?
 * React is a JavaScript library for building User Interface
 */

import React, {Component} from 'react';
class DefineReact extends Component {
    state = {};
    render(){
        return (
            <div className='container p-2'>
            <h3>What is React?</h3>
            <span>React is a JavaScript library for building User Interface</span>
            </div>
        )
    }
}

export default DefineReact;