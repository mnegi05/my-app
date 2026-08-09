/**
 * Give an array of names and their contact details
 * a) Show the names on buttons, and on button click show their contact details with a button for Contact Info.
 * 
 */

import React, {Component,useState } from 'react';

class ShowContactDetailsComp extends Component {
    state = {
        persons : [
            {name:'Jack',age:25,skills:'Javascript,React',email:'jack@gmail.com',mobile:'4325322'},
            {name:'Leo',age:35,skills:'Javascript,Typescript',email:'leo@gmail.com',mobile:'43251232'},
            {name:'Saturn',age:65,skills:'Angular,React,HTML',email:'saturn@gmail.com',mobile:'43656322'},
            {name:'Monkey',age:20,skills:'Java',email:'monkey@gmail.com',mobile:'78576886'},
            {name:'Ronji',age:31,skills:'React',email:'ronji@gmail.com',mobile:'86573543'},
        ],
        currentIndex: -1,
        showContact : false,
    }    

    showDetails = (index)=>{
        
        const newState = {...this.state};
        newState.currentIndex = index;
        newState.showContact = false;
        this.setState(newState);
    }
    showContactInfo = (flag)=>{
        const newState = {...this.state};
        newState.showContact = flag;
        this.setState(newState);
    }
    showPerson = ()=>{
        const {persons,currentIndex,showContact} = this.state;
        const {name,age,skills,email,mobile} = {...persons[currentIndex]};
        return (
                    <div className=''>
                        <h3>Contact Details : </h3>
                            Name : {name} <br />
                            Age : {age} <br />
                            Skills : {skills} <br />
                            
                            { !showContact && <>
                                <button className='btn btn-info' onClick={()=>this.showContactInfo(true)}>Show Contact</button><br />
                            </>}
                            {showContact && (
                                <>
                                <button className='btn btn-info' onClick={()=>this.showContactInfo(false)}>Hide Contact</button><br />
                                Email : {email} <br />
                                Mobile : {mobile} <br />
                                </>
                            )}
                            
                    </div>
                );
    }
    render(){
        const {persons,currentIndex} = this.state;
        return (
            <div className='container p-2'>
                {persons.map((p1,index)=>{
                    return (
                        <>
                        <button className='btn btn-primary m-2' onClick={()=>this.showDetails(index)}>{p1.name}</button>
                        </>
                    )
                })}


                {currentIndex > -1 && (
                    this.showPerson()
                )}
                
            </div>
        )
    }
}

export default ShowContactDetailsComp;