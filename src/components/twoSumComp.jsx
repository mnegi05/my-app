/**
 * Define a component whose state has 2 numbers x and y.
 * a) Render the two numbers, their sum, and the largest number
 * b) Also render, whether the numbers are prime or not.
 */

import React, {Component} from 'react';
class TwoSumComp extends Component {
    state = {
        x : 43,
        y : 67
    };
   
    isPrime = (num)=>{
        let i = 2;
        while(i < num){
            if(num % i === 0) return false;

            i++;
        }
        return true;
    }
    render(){
        const {x,y} = this.state;
        return (
            <div className='container p-2'>
                Number 1 is {x} <br />
                Number 2 is {y} <br />
                Sum is {x+y} <br />
                Largest is {x > y ? x : y} <br />
                
                Number {x} is {this.isPrime(x) ? 'Prime' : 'not Prime'} Number <br />
                Number {y} is {this.isPrime(y) ? 'Prime' : 'not Prime'} Number
            </div>
                    
        );
    }
}

export default TwoSumComp;