
import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate, Link } from 'react-router-dom';
import { clearCart } from '../redux/cartSlice';
import { useAuth } from '../context/AuthContext';

function Checkout() {
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const { user } = useAuth();
    const cartItems = useSelector(state => state.cart.items);

    const [address, setAddress] = useState({
        fullName: user?.name || '',
        phone: '',
        email: user?.email || '',
        street: '',
        city: '',
        state: '',
        pincode: ''
    });

    const [paymentMethod, setPaymentMethod] = useState('COD');
    const [error, setError] = useState('');

    const subtotal = cartItems.reduce(
        (total, item) => total + item.price * item.quantity,
        0
    );

    const formatPrice = price =>
        new Intl.NumberFormat('en-IN', {
            style: 'currency',
            currency: 'INR',
            maximumFractionDigits: 0
        }).format(price);

    const handleChange = event => {
        const { name, value } = event.target;

        setAddress(previous => ({
            ...previous,
            [name]: value
        }));
    };

    const handleSubmit = event => {
        event.preventDefault();
        setError('');

        if (cartItems.length === 0) {
            setError('Your cart is empty.');
            return;
        }

        if (!/^[6-9]\d{9}$/.test(address.phone)) {
            setError('Enter a valid 10-digit Indian mobile number.');
            return;
        }

        if (!/^\d{6}$/.test(address.pincode)) {
            setError('Enter a valid 6-digit PIN code.');
            return;
        }

        const order = {
            id: `ORD${Date.now()}`,
            userId: user.id,
            customerName: address.fullName,
            customerEmail: address.email,
            phone: address.phone,
            shippingAddress: {
                street: address.street,
                city: address.city,
                state: address.state,
                pincode: address.pincode
            },
            items: cartItems.map(item => ({ ...item })),
            subtotal,
            deliveryCharge: 0,
            total: subtotal,
            paymentMethod,
            paymentStatus: 'Pending',
            orderStatus: 'Placed',
            orderDate: new Date().toISOString()
        };

        const existingOrders = JSON.parse(
            localStorage.getItem('orders') || '[]'
        );

        localStorage.setItem(
            'orders',
            JSON.stringify([order, ...existingOrders])
        );

        dispatch(clearCart());

        navigate('/order-success', {
            state: { orderId: order.id }
        });
    };

    if (cartItems.length === 0) {
        return (
            <div className="container py-5 text-center">
                <h3>Your cart is empty</h3>
                <Link to="/products" className="btn btn-primary mt-3">
                    Continue Shopping
                </Link>
            </div>
        );
    }

    return (
        <div className="container py-5">
            <h2 className="mb-4">Checkout</h2>

            {error && (
                <div className="alert alert-danger">
                    {error}
                </div>
            )}

            <form onSubmit={handleSubmit}>
                <div className="row">

                    {/* Delivery Details */}
                    <div className="col-lg-7">
                        <div className="card shadow-sm mb-4">
                            <div className="card-body">
                                <h4 className="mb-3">Delivery Address</h4>

                                <div className="mb-3">
                                    <label className="form-label">Full Name</label>
                                    <input
                                        type="text"
                                        name="fullName"
                                        className="form-control"
                                        value={address.fullName}
                                        onChange={handleChange}
                                        required
                                    />
                                </div>

                                <div className="row">
                                    <div className="col-md-6 mb-3">
                                        <label className="form-label">Mobile Number</label>
                                        <input
                                            type="tel"
                                            name="phone"
                                            className="form-control"
                                            value={address.phone}
                                            onChange={handleChange}
                                            maxLength="10"
                                            required
                                        />
                                    </div>

                                    <div className="col-md-6 mb-3">
                                        <label className="form-label">Email</label>
                                        <input
                                            type="email"
                                            name="email"
                                            className="form-control"
                                            value={address.email}
                                            onChange={handleChange}
                                            required
                                        />
                                    </div>
                                </div>

                                <div className="mb-3">
                                    <label className="form-label">Street Address</label>
                                    <textarea
                                        name="street"
                                        className="form-control"
                                        rows="3"
                                        value={address.street}
                                        onChange={handleChange}
                                        required
                                    />
                                </div>

                                <div className="row">
                                    <div className="col-md-4 mb-3">
                                        <label className="form-label">City</label>
                                        <input
                                            type="text"
                                            name="city"
                                            className="form-control"
                                            value={address.city}
                                            onChange={handleChange}
                                            required
                                        />
                                    </div>

                                    <div className="col-md-4 mb-3">
                                        <label className="form-label">State</label>
                                        <input
                                            type="text"
                                            name="state"
                                            className="form-control"
                                            value={address.state}
                                            onChange={handleChange}
                                            required
                                        />
                                    </div>

                                    <div className="col-md-4 mb-3">
                                        <label className="form-label">PIN Code</label>
                                        <input
                                            type="text"
                                            name="pincode"
                                            className="form-control"
                                            value={address.pincode}
                                            onChange={handleChange}
                                            maxLength="6"
                                            required
                                        />
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Payment Method */}
                        <div className="card shadow-sm mb-4">
                            <div className="card-body">
                                <h4 className="mb-3">Payment Method</h4>

                                <div className="form-check mb-2">
                                    <input
                                        className="form-check-input"
                                        type="radio"
                                        name="paymentMethod"
                                        id="cod"
                                        value="COD"
                                        checked={paymentMethod === 'COD'}
                                        onChange={e => setPaymentMethod(e.target.value)}
                                    />
                                    <label className="form-check-label" htmlFor="cod">
                                        Cash on Delivery
                                    </label>
                                </div>

                                <div className="form-check mb-2">
                                    <input
                                        className="form-check-input"
                                        type="radio"
                                        name="paymentMethod"
                                        id="upi"
                                        value="UPI"
                                        checked={paymentMethod === 'UPI'}
                                        onChange={e => setPaymentMethod(e.target.value)}
                                    />
                                    <label className="form-check-label" htmlFor="upi">
                                        UPI (Demo only)
                                    </label>
                                </div>

                                <div className="form-check">
                                    <input
                                        className="form-check-input"
                                        type="radio"
                                        name="paymentMethod"
                                        id="card"
                                        value="CARD"
                                        checked={paymentMethod === 'CARD'}
                                        onChange={e => setPaymentMethod(e.target.value)}
                                    />
                                    <label className="form-check-label" htmlFor="card">
                                        Debit / Credit Card (Demo only)
                                    </label>
                                </div>

                                <p className="text-muted small mt-3 mb-0">
                                    No real payment will be processed in this project.
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Order Summary */}
                    <div className="col-lg-5">
                        <div className="card shadow-sm">
                            <div className="card-body">
                                <h4>Order Summary</h4>
                                <hr />

                                {cartItems.map(item => (
                                    <div
                                        key={item.id}
                                        className="d-flex justify-content-between mb-3"
                                    >
                                        <span>
                                            {item.name} × {item.quantity}
                                        </span>
                                        <strong>
                                            {formatPrice(item.price * item.quantity)}
                                        </strong>
                                    </div>
                                ))}

                                <hr />

                                <div className="d-flex justify-content-between mb-2">
                                    <span>Subtotal</span>
                                    <strong>{formatPrice(subtotal)}</strong>
                                </div>

                                <div className="d-flex justify-content-between mb-3">
                                    <span>Delivery</span>
                                    <span className="text-success">Free</span>
                                </div>

                                <hr />

                                <div className="d-flex justify-content-between mb-3">
                                    <h5>Total</h5>
                                    <h5 className="text-primary">
                                        {formatPrice(subtotal)}
                                    </h5>
                                </div>

                                <button
                                    type="submit"
                                    className="btn btn-success w-100"
                                >
                                    <i className="bi bi-bag-check me-2"></i>
                                    Place Order
                                </button>

                                <Link
                                    to="/cart"
                                    className="btn btn-outline-secondary w-100 mt-2"
                                >
                                    Back to Cart
                                </Link>
                            </div>
                        </div>
                    </div>

                </div>
            </form>
        </div>
    );
}

export default Checkout;
