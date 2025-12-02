import React from 'react';
import { Link } from 'react-router-dom';
import ProductSearch from './ProductSearch';
import '../css/navbar.css';

const Navbar = () => {
    return (
        <header>
            <div className="top-bar d-flex justify-content-end align-items-center px-3">
                <Link to="/carrito" className="btn btn-top">
                    <i className="fas fa-shopping-cart" /> Carrito
                </Link>
                <Link to="/mi-cuenta" className="btn btn-top">
                    <i className="fas fa-user-circle" /> Cuenta
                </Link>
            </div>

            <nav className="navbar navbar-expand-lg navbar-light fixed-top">
                <div className="container">

                    <Link className="navbar-brand" to="/">
                        <img
                            src="/img/logo1.png"
                            alt="Biscotti"
                            height="60"
                            className="d-inline-block align-text-top me-2"
                        />
                        <i className="bi bi-house-heart-fill pet-icon" /> Biscotti Cordano
                    </Link>

                    <button
                        className="navbar-toggler"
                        type="button"
                        data-bs-toggle="collapse"
                        data-bs-target="#navbarNav"
                        aria-controls="navbarNav"
                        aria-expanded="false"
                        aria-label="Toggle navigation"
                    >
                        <span className="navbar-toggler-icon" />
                    </button>

                    <div className="collapse navbar-collapse" id="navbarNav">
                        <ul className="navbar-nav ms-auto align-items-center">
                            <li className="nav-item">
                                <Link className="nav-link" to="/">
                                    Inicio
                                </Link>
                            </li>
                            <li className="nav-item">
                                <Link className="nav-link" to="/productos">
                                    Productos
                                </Link>
                            </li>
                            <li className="nav-item">
                                <Link className="nav-link" to="/contacto">
                                    Contacto
                                </Link>
                            </li>
                            <li className="nav-item">
                                <Link className="nav-link" to="/conocenos">
                                    Conocenos
                                </Link>
                            </li>
                        </ul>
                        <div className="d-flex ms-lg-3 mt-3 mt-lg-0">
                            <ProductSearch />
                        </div>
                    </div>
                </div>
            </nav>
        </header>
    );
};

export default Navbar;