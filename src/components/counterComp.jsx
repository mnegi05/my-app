/**
 * Counting Machine
 * 1) Two Component are defined
 *      a) Counting Machine
 *      b) Counters
 * 2) Show counters with increment implemented in the local state of the Component Counter
 * 3) Counting Machine passed the details of each counter as props 
 */

import React, {Component,useState } from 'react';

class CounterComp extends Component {
    state = {
        
    }   
    
    render(){
        const {counter,onDelete,onCounterChange} = this.props;
        const {alphabet,count,id} = counter;

        return <>
            <div className='container row m-3'>
                <div className='col-4'>
                    Alphabet = {alphabet}     Count = {count} 
                </div>
                <div className='col-1'>
                    <button className='btn btn-info p-1' onClick={()=>onCounterChange(id,'increment')}>Increment</button>
                    
                </div>

                <div className='col-1'>
                    <button className='btn btn-danger p-1' onClick={()=>onCounterChange(id,'decrement')}>Decrement</button>
                </div>

                <div className='col-1'>
                    <button className='btn btn-danger p-1' onClick={()=>onDelete(id)}>Delete</button>
                </div>
            </div>
        </>;    
    }
}

export default CounterComp;

