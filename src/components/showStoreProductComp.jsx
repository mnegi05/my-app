/**
 * Given the products in a store, render the product in a table. Along with each product, button add is shown. Whent the add button is clicked, the Cart shown on top is updated. If the item is already present in it, its quantity is updated, otherwise it will added to the cart.
 */

import React, {Component,useState } from 'react';

class ShowStoreProductComp extends Component {
    state = {
        products : [
            {name:'Pepsi',price:65},
            {name:'Dairy Milk',price:49},
            {name:'Amul Cream',price:41},
            {name:'Verka Milk',price:34},
        ],
        cart:[],
    }   
    
    addToCart = (index)=>{
        const newState = {...this.state};
        let p1 = newState.products[index];
        let c1 = newState.cart.find(c1=>c1.name === p1.name);

        c1 ? c1.qty+=1 : newState.cart.push({...p1,qty:1});
        
        this.setState(newState);
    }

    showCart = ()=>{
        const {cart} = this.state;
        if(!cart.length) return (<><h2 className='text-danger'>Cart is Empty</h2></>)
        
        return (<>
            <h2 className='text-info'>Product in Cart</h2>
            <ul>
                {cart.map(c1=>{
                    const {name,price,qty} = c1;
                    return (<>
                    <li>Product : {name} , Price : {price} , Quantity : {qty} , total Price : {price * qty}</li>
                    </>)
                })}
            </ul>
        </>)
    }
    showProduct = ()=>{
        const {products} = this.state;
        return (<>
        <h2>Products in Store</h2>
                <div className='row bg-dark text-white text-center'>
                    <div className='col-4 border'>Name</div>
                    <div className='col-4 border'>Price</div>
                    <div className='col-4 border'></div>
                </div>

                {products.map((p1,index)=>{
                    const {name,price} = p1;
                    return (<>
                        <div className="row text-center">
                            <div className="col-4 border">{name}</div>
                            <div className="col-4 border">{price}</div>
                            <div className="col-4 border"> <span className='btn btn-primary p-1 m-1' onClick={()=>{this.addToCart(index)}}>Add</span></div>
                        </div>
                    </>)
                })}
        </>)
    }
    render(){
        const {products,cart} = this.state;
        return (
            <div className='row container p-2'>
                {this.showProduct()}
                
                <div className='mt-5'>
                </div>

                {this.showCart()}
            </div>
        )
    }
}

export default ShowStoreProductComp;

