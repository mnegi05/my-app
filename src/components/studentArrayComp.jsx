/**
 * Define a component whose state has an array of students where each student is JSON.
 * a) Render the array as a table.
 * b) Show the row in green if the total marks is atleast 60, otherwise red.
 * c) Filter the array and show only those whose total is atleast 60.
 */

import React, {Component} from 'react';
class StudentArrayComp extends Component {
    state = {
        students : [
            {name:'ABC',maths:34,english:16},
            {name:'CDE',maths:23,english:47},
            {name:'GHI',maths:26,english:21},
            {name:'MNO',maths:45,english:50},
            {name:'RST',maths:18,english:74},

        ],
    };

    getRowStyle = (m1,m2)=>{
        return  (m1 + m2 >=60) ? 'bg-success' : 'bg-danger';
        
    }
    showFilterData = ()=>{

    }
   
    render(){
        const {students} = this.state;
        
        return (
            <div className='container p-2'>
                    <div>Show Student record in table</div>
                
                    <div className='row bg-dark text-white text-center'>
                        <div className='col-4 border'>Name</div>
                        <div className='col-4 border'>Maths</div>
                        <div className='col-4 border'>English</div>
                    </div>
                    {students.filter(st=>st.maths+st.english >=60 ).map(st=>{
                        let {name,maths,english} = st;
                        return(
                            <div className={'row text-center ' + this.getRowStyle(maths,english)}>
                                <div className='col-4 border'>{name}</div>
                                <div className='col-4 border'>{maths}</div>
                                <div className='col-4 border'>{english}</div>
                            </div>
                        )
                    })}
            </div>
                    
        );
    }
}

export default StudentArrayComp;