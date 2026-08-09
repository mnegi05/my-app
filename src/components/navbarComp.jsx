/**
 * Define a component that renders Hello World!
 */

import { Component } from 'react';
class NavbarComp extends Component {

    render() {
        const { count, qty } = this.props;
        return (
            <nav className="navbar navbar-expand-sm navbar-dark bg-dark">
                <a className="navbar-brand" href="#">
                    MySystem
                </a>
                <div className="container" id="navbarSupportedContent">
                    <ul className="navbar-nav me-auto mb-2">
                        <li className="nav-item">
                            <a className="nav-link" href="#">
                                Products
                                <span className="ms-1 badge badge-pill bg-secondary">{count}</span>
                            </a>
                        </li>

                        <li className="nav-item">
                            <a className="nav-link" href="#">
                                Quantity
                                <span className="ms-1 badge badge-pill bg-secondary">{qty}</span>
                            </a>
                        </li>
                    </ul>
                </div>
            </nav>
        )
    }
}

export default NavbarComp;