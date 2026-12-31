
import { Link, useLocation } from 'react-router-dom';

function OrderSuccess() {
    const location = useLocation();
    const orderId = location.state?.orderId;

    return (
        <div className="container py-5 text-center">
            <i className="bi bi-check-circle-fill text-success display-1"></i>

            <h2 className="mt-3">Order Placed Successfully!</h2>

            <p className="text-muted">
                Thank you for shopping with ShopElectronics.
            </p>

            {orderId && (
                <p>
                    Your Order ID:
                    <strong className="ms-2">{orderId}</strong>
                </p>
            )}

            <div className="mt-4">
                <Link to="/orders" className="btn btn-primary me-2">
                    View My Orders
                </Link>

                <Link to="/products" className="btn btn-outline-secondary">
                    Continue Shopping
                </Link>
            </div>
        </div>
    );
}

export default OrderSuccess;
