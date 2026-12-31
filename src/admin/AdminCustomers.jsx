
import { useState } from 'react';
import { getUsers } from '../utils/storage';

function AdminCustomers() {
    const [customers] = useState(() =>
        getUsers().filter(user => user.role === 'CUSTOMER')
    );

    return (
        <div className="container-fluid py-4">
            <h2 className="mb-4">Customer Management</h2>

            <div className="card shadow-sm">
                <div className="card-header">
                    <h5 className="mb-0">
                        Registered Customers ({customers.length})
                    </h5>
                </div>

                <div className="card-body table-responsive">
                    <table className="table table-bordered table-hover">
                        <thead className="table-dark">
                            <tr>
                                <th>ID</th>
                                <th>Name</th>
                                <th>Email</th>
                                <th>Role</th>
                            </tr>
                        </thead>

                        <tbody>
                            {customers.map(customer => (
                                <tr key={customer.id}>
                                    <td>{customer.id}</td>
                                    <td>{customer.name}</td>
                                    <td>{customer.email}</td>
                                    <td>
                                        <span className="badge bg-info">
                                            {customer.role}
                                        </span>
                                    </td>
                                </tr>
                            ))}

                            {customers.length === 0 && (
                                <tr>
                                    <td colSpan="4" className="text-center">
                                        No customers registered.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}

export default AdminCustomers;
