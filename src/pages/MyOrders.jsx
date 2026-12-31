
import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { Link } from 'react-router-dom';
import EmptyState from '../components/EmptyState';

function MyOrders() {
    const { user } = useAuth();

    const [orders] = useState(() => {
        const allOrders = JSON.parse(
            localStorage.getItem('orders') || '[]'
        );

        return allOrders.filter(
            order => order.userId === user.id
        );
    });

    const formatPrice = price =>
        new Intl.NumberFormat('en-IN', {
            style: 'currency',
            currency: 'INR',
            maximumFractionDigits: 0
        }).format(price);

    return (
        <div className="container py-5">
            <h2 className="mb-4">My Orders</h2>

            {orders.length === 0 ? (
                <EmptyState
                    icon="bi-box-seam"
                    title="No orders found"
                    message="You have not placed any orders yet."
                    buttonText="Start Shopping"
                    buttonLink="/products"
                />
            ) : (
                orders.map(order => (
                    <div className="card shadow-sm mb-4" key={order.id}>
                        <div className="card-body">
                            <div className="row align-items-center">
                                <div className="col-md-3">
                                    <small className="text-muted">Order ID</small>
                                    <p className="fw-bold">{order.id}</p>
                                </div>

                                <div className="col-md-3">
                                    <small className="text-muted">Order Date</small>
                                    <p>
                                        {new Date(order.orderDate).toLocaleDateString('en-IN')}
                                    </p>
                                </div>

                                <div className="col-md-3">
                                    <small className="text-muted">Order Status</small>
                                    <p>
                                        <span className="badge bg-success">
                                            {order.orderStatus}
                                        </span>
                                    </p>
                                </div>

                                <div className="col-md-3">
                                    <small className="text-muted">Total Amount</small>
                                    <p className="fw-bold text-primary">
                                        {formatPrice(order.total)}
                                    </p>
                                </div>
                            </div>

                            <hr />

                            <h6>Products</h6>

                            {order.items.map(item => (
                                <div
                                    key={item.id}
                                    className="d-flex justify-content-between mb-2"
                                >
                                    <span>
                                        {item.name} × {item.quantity}
                                    </span>
                                    <span>
                                        {formatPrice(item.price * item.quantity)}
                                    </span>
                                </div>
                            ))}

                            <hr />

                            <p className="mb-1">
                                <strong>Payment Method:</strong> {order.paymentMethod}
                            </p>

                            <p className="mb-0">
                                <strong>Payment Status:</strong> {order.paymentStatus}
                            </p>
                        </div>
                    </div>
                ))
            )}
        </div>
    );
}

export default MyOrders;
