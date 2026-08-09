/**
 * Define a component whose state has an array of numbers.
 * a) it renders the array of numbers as a list.
 * b) it sorts the numbers in ascending order and render them as a list.
 */

import React, {Component} from 'react';
class ArrayStateComp extends Component {
    state = {
        arrayList : [12,34,53,65,21]
    };
   
    render(){
        const {arrayList} = this.state;
        const arraySorted = arrayList.sort();
        return (
            <div className='container p-2'>
                <h2>Show Array is list : </h2>
                <ul>
                    {arraySorted.map(ar=>{
                        return(<li>{ar}</li>)
                    })}
                </ul>
            </div>
                    
        );
    }
}

export default ArrayStateComp;