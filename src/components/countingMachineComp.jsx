/**
 * Counting Machine
 * 1) Two Component are defined
 *      a) Counting Machine
 *      b) Counters
 * 2) Show counters with increment implemented in the local state of the Component Counter
 * 3) Counting Machine passed the details of each counter as props 
 * 4) Delete a counter with CounterMachine passing a function to delete the counter as a prop
 * 5) Implement a reset counters 
 *      a) with local state in each counter
 *      b) does it work
 */

import React, {Component,useState } from 'react';
import CounterComp from './counterComp';

class CountingMachineComp extends Component {
    state = {
        counters : [
            {id:12,alphabet : 'A',count : 1},
            {id:2,alphabet : 'B',count : 0},
            {id:5,alphabet : 'C',count : 2},
            {id:9,alphabet : 'D',count : 0},
        ]
    }   

    deleleCounter = (id)=>{
        const newState = {...this.state};
        let index = newState.counters.findIndex(ct=>ct.id === id);
        newState.counters.splice(index,1);
        this.setState(newState);
    }

    handleCounter = (id,key)=>{
        const newState = {...this.state};
        let c1 = newState.counters.find(ct=>ct.id === id);
        if(key == 'decrement'){
            if(c1.count > 0){
                c1.count = c1.count - 1;
            }
        }
        else{
            c1.count+=1 
        }
        this.setState(newState);
    }

    resetAll = ()=>{
        const newState = {...this.state};
        let c1 = newState.counters.map(ct=>({id:ct.id,alphabet:ct.alphabet,count:0}));
        newState.counters = c1;
        this.setState(newState);
    }

    render(){
        const {counters} = this.state;
        return (<>
            {counters.map(ct=><CounterComp counter={ct} onDelete={this.deleleCounter} onCounterChange={this.handleCounter} />)}

            <button className='btn btn-info m-1 p-1' onClick={()=>{this.resetAll()}}>Reset All</button>
        </>)
    }
}

export default CountingMachineComp;

