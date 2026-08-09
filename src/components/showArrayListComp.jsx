/**
 * Give list1, an array of names,
 * a) Show the names in list1. Clicking on any names will remove it form list1 and add it to list2.
 * b) Show a X button with the names in list2. Clicking on the x button with remove the item from list2  and adds back to list1.
 */

import React, {Component,useState } from 'react';

class ShowArrayListComp extends Component {
    state = {
        list1 : ['Jack','Leo','Saturn','Monkey','Ronji'],
        list2 : [],
    }   
    
    updateList1 = (index)=>{
        const newState = {...this.state};

        let name = newState.list1.splice(index,1);
        newState.list2.push(name);

        this.setState(newState);
    }

    updateList2 = (index)=>{
        const newState = {...this.state};

        let name = newState.list2.splice(index,1);
        newState.list1.push(name);

        this.setState(newState);
    }

    render(){
        const {list1,list2} = this.state;
        return (
            <div className='row container p-2'>
                <div className="col-4 border">
                    <h2>List 1</h2>
                    {list1.map((l1,index)=>{
                    return (
                        <>
                        <span onClick={()=>this.updateList1(index)}>{l1}</span> <br />
                        </>
                    )
                })}</div>
                <div className="col-4 border">
                    <h2>List 2</h2>
                    {list2.map((l1,index)=>{
                    return (
                        <>
                        <span > <span className='me-5'>{l1}</span> <span className='btn btn-danger text-white py-0 px-1' onClick={()=>this.updateList2(index)}>X</span></span> <br />
                        
                        </>
                    )
                })}</div>
                
            </div>
        )
    }
}

export default ShowArrayListComp;