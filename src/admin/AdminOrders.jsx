
import { useState } from 'react';
import {
    getOrders,
    saveOrders
} from '../utils/storage';

function AdminOrders() {
    const [orders, setOrders] = useState(() => getOrders());

    const updateStatus = (orderId, newStatus) => {
        const updatedOrders = orders.map(order =>
            order.id === orderId
                ? { ...order, orderStatus: newStatus }
                : order
        );

        setOrders(updatedOrders);
        saveOrders(updatedOrders);
    };

    const formatPrice = price =>
        new Intl.NumberFormat('en-IN', {
            style: 'currency',
            currency: 'INR',
            maximumFractionDigits: 0
        }).format(price);

    const getStatusColor = status => {
        const colors = {
            Placed: 'primary',
            Processing: 'info',
            Shipped: 'warning',
            Delivered: 'success',
            Cancelled: 'danger'
        };

        return colors[status] || 'secondary';
    };

    return (
        <div className="container-fluid py-4">
            <h2 className="mb-4">Order Management</h2>

            <div className="card shadow-sm">
                <div className="card-header">
                    <h5 className="mb-0">
                        All Orders ({orders.length})
                    </h5>
                </div>

                <div className="card-body table-responsive">
                    <table className="table table-bordered table-hover align-middle">
                        <thead className="table-dark">
                            <tr>
                                <th>Order ID</th>
                                <th>Customer</th>
                                <th>Date</th>
                                <th>Items</th>
                                <th>Total</th>
                                <th>Payment</th>
                                <th>Status</th>
                                <th>Update Status</th>
                            </tr>
                        </thead>

                        <tbody>
                            {orders.map(order => (
                                <tr key={order.id}>
                                    <td>{order.id}</td>
                                    <td>
                                        {order.customerName}
                                        <br />
                                        <small>{order.customerEmail}</small>
                                    </td>

                                    <td>
                                        {new Date(order.orderDate).toLocaleDateString('en-IN')}
                                    </td>

                                    <td>
                                        {order.items.reduce(
                                            (total, item) => total + item.quantity,
                                            0
                                        )}
                                    </td>

                                    <td>{formatPrice(order.total)}</td>

                                    <td>
                                        {order.paymentMethod}
                                        <br />
                                        <small>{order.paymentStatus}</small>
                                    </td>

                                    <td>
                                        <span className={`badge bg-${getStatusColor(order.orderStatus)}`}>
                                            {order.orderStatus}
                                        </span>
                                    </td>

                                    <td>
                                        <select
                                            className="form-select form-select-sm"
                                            value={order.orderStatus}
                                            onChange={e =>
                                                updateStatus(order.id, e.target.value)
                                            }
                                        >
                                            <option value="Placed">Placed</option>
                                            <option value="Processing">Processing</option>
                                            <option value="Shipped">Shipped</option>
                                            <option value="Delivered">Delivered</option>
                                            <option value="Cancelled">Cancelled</option>
                                        </select>
                                    </td>
                                </tr>
                            ))}

                            {orders.length === 0 && (
                                <tr>
                                    <td colSpan="8" className="text-center">
                                        No orders available.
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

export default AdminOrders;
