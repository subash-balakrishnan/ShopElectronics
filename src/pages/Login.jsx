
import { useState } from 'react';

import {
    Link,
    useNavigate
} from 'react-router-dom';

import { useAuth } from '../context/AuthContext';

function Login() {

    const navigate = useNavigate();

    const { login } = useAuth();

    const [formData, setFormData] = useState({
        email: '',
        password: ''
    });

    const [error, setError] = useState('');

    const handleChange = (e) => {

        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });

    };

    const handleSubmit = (e) => {

        e.preventDefault();

        setError('');

        const result = login(
            formData.email.trim(),
            formData.password,
            'CUSTOMER'
        );

        if (result.success) {

            navigate('/profile');

        } else {

            setError(result.message);

        }

    };

    return (

        <div className="container mt-5 mb-5">

            <div className="row justify-content-center">

                <div className="col-md-6 col-lg-5">

                    <div className="card shadow border-0">

                        <div className="card-body p-4">

                            <div className="text-center mb-4">

                                <i className="bi bi-person-circle display-3 text-primary"></i>

                                <h3 className="fw-bold mt-2">
                                    Customer Login
                                </h3>

                                <p className="text-muted">
                                    Login to your ShopElectronics account
                                </p>

                            </div>

                            {error && (
                                <div className="alert alert-danger">
                                    {error}
                                </div>
                            )}

                            <form onSubmit={handleSubmit}>

                                <div className="mb-3">

                                    <label className="form-label">
                                        Email Address
                                    </label>

                                    <input
                                        type="email"
                                        name="email"
                                        className="form-control"
                                        placeholder="Enter your email"
                                        value={formData.email}
                                        onChange={handleChange}
                                        required
                                    />

                                </div>

                                <div className="mb-3">

                                    <label className="form-label">
                                        Password
                                    </label>

                                    <input
                                        type="password"
                                        name="password"
                                        className="form-control"
                                        placeholder="Enter your password"
                                        value={formData.password}
                                        onChange={handleChange}
                                        required
                                    />

                                </div>

                                <button
                                    type="submit"
                                    className="btn btn-primary w-100"
                                >
                                    Login
                                </button>

                            </form>

                            <div className="text-center mt-3">

                                <p>
                                    Don't have an account?
                                    {' '}
                                    <Link to="/register">
                                        Register here
                                    </Link>
                                </p>

                                <Link to="/admin/login">
                                    Admin Login
                                </Link>

                            </div>

                        </div>

                    </div>

                </div>

            </div>

        </div>

    );

}

export default Login;
