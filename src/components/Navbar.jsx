import { useState } from 'react';
import { useSelector } from 'react-redux';
import {
    Link,
    useNavigate
} from 'react-router-dom';

import { useAuth } from '../context/AuthContext';

function Navbar() {

    const [search, setSearch] = useState('');

    const navigate = useNavigate();

    const { user, logout } = useAuth();

    const handleSearch = (e) => {

        e.preventDefault();

        navigate(`/products?search=${encodeURIComponent(search)}`);

        setSearch('');

    };

    const handleLogout = () => {

        logout();

        navigate('/');

    };

    const cartItems = useSelector(state => state.cart.items);

    const cartCount = cartItems.reduce(
        (total, item) => total + item.quantity,
        0
    );

    return (

        <nav className="navbar navbar-expand-lg navbar-dark bg-primary">

            <div className="container">

                <Link className="navbar-brand fw-bold fs-4" to="/">
                    <i className="bi bi-shop me-2"></i>
                    ShopElectronics
                </Link>

                <button
                    className="navbar-toggler"
                    type="button"
                    data-bs-toggle="collapse"
                    data-bs-target="#navbarContent"
                >
                    <span className="navbar-toggler-icon"></span>
                </button>

                <div className="collapse navbar-collapse" id="navbarContent">

                    <form
                        className="d-flex mx-auto my-2 my-lg-0"
                        onSubmit={handleSearch}
                    >

                        <input
                            className="form-control me-2"
                            type="search"
                            placeholder="Search electronics..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                        />

                        <button className="btn btn-light" type="submit">
                            <i className="bi bi-search"></i>
                        </button>

                    </form>

                    <ul className="navbar-nav ms-auto align-items-lg-center">

                        <li className="nav-item">
                            <Link className="nav-link" to="/">
                                Home
                            </Link>
                        </li>

                        <li className="nav-item">
                            <Link className="nav-link" to="/products">
                                Products
                            </Link>
                        </li>

                        {user ? (

                            <>
                                <span className="navbar-text me-3">
                                    Welcome, {user.name}
                                </span>

                                {user.role === 'ADMIN' && (
                                    <>
                                        <Link to="/admin/dashboard" className="nav-link">
                                            Dashboard
                                        </Link>

                                        <Link to="/admin/products" className="nav-link">
                                            Products
                                        </Link>

                                        <Link to="/admin/customers" className="nav-link">
                                            Customers
                                        </Link>

                                        <Link to="/admin/orders" className="nav-link">
                                            Orders
                                        </Link>
                                    </>
                                )}

                                {/* Customer My Orders */}
                                {user.role === 'CUSTOMER' && (
                                    <Link to="/orders" className="nav-link">
                                        <i className="bi bi-box-seam me-1"></i>
                                        My Orders
                                    </Link>
                                )}

                                <Link to="/profile" className="nav-link">
                                    My Account
                                </Link>

                                <button
                                    className="btn btn-outline-light"
                                    onClick={handleLogout}
                                >
                                    Logout
                                </button>
                            </>
                        ) : (

                            <>

                                <li className="nav-item">
                                    <Link className="nav-link" to="/login">
                                        Login
                                    </Link>
                                </li>

                                <li className="nav-item">
                                    <Link className="nav-link" to="/register">
                                        Register
                                    </Link>
                                </li>

                                <li className="nav-item">
                                    <Link className="nav-link" to="/admin/login">
                                        Admin
                                    </Link>
                                </li>

                            </>

                        )}

                        <li className="nav-item ms-lg-3">

                            <Link to="/cart" className="btn btn-outline-light position-relative">
                                <i className="bi bi-cart3 me-1"></i>
                                Cart

                                <span className="badge bg-danger ms-1">
                                    {cartCount}
                                </span>
                            </Link>

                        </li>

                    </ul>

                </div>

            </div>

        </nav>

    );

}

export default Navbar;
