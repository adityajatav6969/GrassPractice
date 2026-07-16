import React from 'react'
import { Link } from 'react-router-dom'

const Navbar = () => {
    return (
        <div id="navbar">
            <nav className="navbar navbar-expand-lg bg-body-tertiary">
                <div className="container-fluid">
                    <Link className="navbar-brand" to="/"><span><i className="bi bi-amazon"></i></span></Link>
                    <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
                        <span className="navbar-toggler-icon"></span>
                    </button>
                    <div className="collapse navbar-collapse justify-content-end" id="navbarSupportedContent">
                        <ul className="navbar-nav mb-2 mb-lg-0">
                            <li className="nav-item">
                                <Link className="nav-link active" aria-current="page" to="/">Home</Link>
                            </li>
                            <li className="nav-item">
                                <Link className="nav-link" to="/contact">Contact</Link>
                            </li>
                            <li className="nav-item">
                                <Link className="nav-link" to="/child1">Child 1</Link>
                            </li>
                            <li className="nav-item">
                                <Link className="nav-link" to="/color-switcher">Color Switcher</Link>
                            </li>
                            <li className="nav-item">
                                <Link className="nav-link" to="/playground">Playground</Link>
                            </li>
                            <li className="nav-item">
                                <Link className="nav-link" to="/todo">Todo App</Link>
                            </li>
                            <li className="nav-item">
                                <Link className="nav-link" to="/api-fetching2">API Fetching</Link>
                            </li>
                            <li className="nav-item ms-lg-3">
                                <Link className="btn btn-primary text-white px-3 py-1 mt-1" to="/register" style={{ borderRadius: '20px', fontWeight: '500' }}>Register</Link>
                            </li>

                        </ul>
                    </div>
                </div>
            </nav>
        </div>
    )
}

export default Navbar