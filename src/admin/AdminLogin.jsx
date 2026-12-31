
import { useState } from 'react';

import {
    Link,
    useNavigate
} from 'react-router-dom';

import { useAuth } from '../context/AuthContext';

function AdminLogin() {

    const navigate = useNavigate();

    const { login } = useAuth();

    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    const [error, setError] = useState('');

    const handleSubmit = (e) => {

        e.preventDefault();

        setError('');

        const result = login(
            email.trim(),
            password,
            'ADMIN'
        );

        if (result.success) {

            navigate('/admin/dashboard');

        } else {

            setError('Invalid admin credentials.');

        }

    };

    return (

        <div className="container mt-5 mb-5">

            <div className="row justify-content-center">

                <div className="col-md-6 col-lg-5">

                    <div className="card shadow border-0">

                        <div className="card-header bg-dark text-white text-center p-4">

                            <i className="bi bi-shield-lock display-3"></i>

                            <h3 className="mt-2">
                                Admin Login
                            </h3>

                            <p className="mb-0">
                                ShopElectronics Administration
                            </p>

                        </div>

                        <div className="card-body p-4">

                            {error && (
                                <div className="alert alert-danger">
                                    {error}
                                </div>
                            )}

                            <form onSubmit={handleSubmit}>

                                <div className="mb-3">

                                    <label className="form-label">
                                        Admin Email
                                    </label>

                                    <input
                                        type="email"
                                        className="form-control"
                                        placeholder="Enter admin email"
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                        required
                                    />

                                </div>

                                <div className="mb-3">

                                    <label className="form-label">
                                        Password
                                    </label>

                                    <input
                                        type="password"
                                        className="form-control"
                                        placeholder="Enter admin password"
                                        value={password}
                                        onChange={(e) => setPassword(e.target.value)}
                                        required
                                    />

                                </div>

                                <button
                                    type="submit"
                                    className="btn btn-dark w-100"
                                >
                                    Admin Login
                                </button>

                            </form>

                            <div className="text-center mt-3">

                                <Link to="/login">
                                    Back to Customer Login
                                </Link>

                            </div>

                        </div>

                    </div>

                </div>

            </div>

        </div>

    );

}

export default AdminLogin;
