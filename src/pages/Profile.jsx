
import { useAuth } from '../context/AuthContext';

function Profile() {

    const { user } = useAuth();

    return (

        <div className="container mt-5 mb-5">

            <div className="card shadow-sm border-0">

                <div className="card-body p-5">

                    <div className="text-center">

                        <i className="bi bi-person-circle display-1 text-primary"></i>

                        <h2 className="mt-3">
                            Welcome, {user.name}!
                        </h2>

                        <p className="text-muted">
                            Customer Dashboard
                        </p>

                    </div>

                    <hr />

                    <h5>Customer Information</h5>

                    <div className="row mt-4">

                        <div className="col-md-6 mb-3">

                            <strong>Customer ID</strong>

                            <p>{user.id}</p>

                        </div>

                        <div className="col-md-6 mb-3">

                            <strong>Customer Name</strong>

                            <p>{user.name}</p>

                        </div>

                        <div className="col-md-6 mb-3">

                            <strong>Email Address</strong>

                            <p>{user.email}</p>

                        </div>

                        <div className="col-md-6 mb-3">

                            <strong>Account Role</strong>

                            <p>
                                <span className="badge bg-success">
                                    {user.role}
                                </span>
                            </p>

                        </div>

                    </div>

                </div>

            </div>

        </div>

    );

}

export default Profile;
