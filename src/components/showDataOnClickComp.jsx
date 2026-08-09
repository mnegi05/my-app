/**
 * Define a component that renders 2 button ABC and 123
 * a) Clicking on the button with ABC shows ABC on the screen, while clicking on 123 shows 123
 * b) Also keep count of number of times a each button is clicked and display it.
 */

import React, {Component,useState } from 'react';

class ShowDataOnClickComp extends Component {
    state = {
        displayText:'',
        count : 0,
    }    

    showData = (text)=>{
        const newState = {...this.state};
        newState.displayText = text;
        newState.count+=1;
        this.setState(newState);
    }
    render(){
        return (
            <div className='container p-2'>
            <button className="btn btn-primary mx-1" onClick={()=>this.showData('ABC')} >ABC</button>
            <button className="btn btn-primary mx-1" onClick={()=>this.showData('123')} >123</button>
            <h1>Text to Display : {this.state.displayText}</h1>
            <h3>Button Clicked Count : {this.state.count}</h3>
            </div>
        )
    }
}

export default ShowDataOnClickComp;