/**
 * Define a component whose state has 3 strings - s1,s2,s3.
 * a) Render the 3 strings
 * b) Define the functions that return the JSX expression rendering the strings and use it to render the strings.
 */

import React, {Component} from 'react';
class ThreeStringComp extends Component {
    state = {
        s1:'React',
        s2:'Javascript',
        s3:'Learning'
    };

    showStateString = ()=>{
        const {s1,s2,s3} = this.state;
        return (
            <div className='container p-2'>
            <h3>Displaying Three String - </h3>
            <h5>{s1}</h5>
            <h5>{s2}</h5>
            <h5>{s3}</h5>
            </div>
        );
    }
    
    render(){
        
        return (
            <>
            {this.showStateString()}
            </>
        );
    }
}

export default ThreeStringComp;