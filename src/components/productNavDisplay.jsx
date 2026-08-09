/**
 * Define a component that renders Hello World!
 */

import { Component } from 'react';
import NavbarComp from './navbarComp';
class ProductNavDisplay extends Component {
    state = {
        count: 10,
        qty: 24,
    }
    render() {
        const { count, qty } = this.state;
        return (
            <>
                <NavbarComp count={count} qty={qty} />
                <div className='container p-2'>
                    <h5>Count: {count}</h5>
                    <h5>Quantity: {qty}</h5>
                </div>
            </>
        )
    }
}

export default ProductNavDisplay;