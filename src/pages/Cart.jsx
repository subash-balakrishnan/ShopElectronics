
import { useDispatch, useSelector } from 'react-redux';
import {
    increaseQuantity,
    decreaseQuantity,
    removeFromCart,
    clearCart
} from '../redux/cartSlice';
import { Link } from 'react-router-dom';

function Cart() {
    const dispatch = useDispatch();

    const cartItems = useSelector(
        state => state.cart.items
    );

    const subtotal = cartItems.reduce(
        (total, item) => total + item.price * item.quantity,
        0
    );

    const formatPrice = (price) =>
        new Intl.NumberFormat('en-IN', {
            style: 'currency',
            currency: 'INR',
            maximumFractionDigits: 0
        }).format(price);

    if (cartItems.length === 0) {
        return (
            <div className="container py-5 text-center">
                <i className="bi bi-cart-x display-1 text-secondary"></i>
                <h2 className="mt-3">Your cart is empty</h2>
                <p className="text-muted">
                    Add some electronics products to your cart.
                </p>
                <Link to="/products" className="btn btn-primary">
                    Continue Shopping
                </Link>
            </div>
        );
    }

    return (
        <div className="container py-5">
            <div className="d-flex justify-content-between align-items-center mb-4">
                <h2>Shopping Cart</h2>

                <button
                    className="btn btn-outline-danger btn-sm"
                    onClick={() => dispatch(clearCart())}
                >
                    <i className="bi bi-trash me-1"></i>
                    Clear Cart
                </button>
            </div>

            <div className="row">
                <div className="col-lg-8">
                    {cartItems.map(item => (
                        <div className="card mb-3" key={item.id}>
                            <div className="card-body">
                                <div className="row align-items-center">
                                    <div className="col-md-3">
                                        <img
                                            src={item.image}
                                            alt={item.name}
                                            className="img-fluid"
                                        />
                                    </div>

                                    <div className="col-md-5">
                                        <h5>{item.name}</h5>
                                        <p className="text-muted mb-1">
                                            {item.brand}
                                        </p>
                                        <strong>{formatPrice(item.price)}</strong>
                                    </div>

                                    <div className="col-md-4">
                                        <div className="d-flex align-items-center gap-2">
                                            <button
                                                className="btn btn-outline-secondary btn-sm"
                                                onClick={() =>
                                                    dispatch(decreaseQuantity(item.id))
                                                }
                                            >
                                                -
                                            </button>

                                            <span className="fw-bold">
                                                {item.quantity}
                                            </span>

                                            <button
                                                className="btn btn-outline-secondary btn-sm"
                                                onClick={() =>
                                                    dispatch(increaseQuantity(item.id))
                                                }
                                            >
                                                +
                                            </button>

                                            <button
                                                className="btn btn-outline-danger btn-sm ms-2"
                                                onClick={() =>
                                                    dispatch(removeFromCart(item.id))
                                                }
                                                title="Remove product"
                                            >
                                                <i className="bi bi-trash"></i>
                                            </button>
                                        </div>

                                        <p className="mt-2 mb-0">
                                            Total: {formatPrice(item.price * item.quantity)}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="col-lg-4">
                    <div className="card shadow-sm">
                        <div className="card-body">
                            <h4>Order Summary</h4>
                            <hr />

                            <div className="d-flex justify-content-between mb-3">
                                <span>Subtotal</span>
                                <strong>{formatPrice(subtotal)}</strong>
                            </div>

                            <div className="d-flex justify-content-between mb-3">
                                <span>Delivery</span>
                                <span className="text-success">Free</span>
                            </div>

                            <hr />

                            <div className="d-flex justify-content-between mb-3">
                                <strong>Total</strong>
                                <strong className="text-primary">
                                    {formatPrice(subtotal)}
                                </strong>
                            </div>

                            <Link
                                to="/checkout"
                                className="btn btn-primary w-100"
                            >
                                Proceed to Checkout
                            </Link>

                            <Link
                                to="/products"
                                className="btn btn-outline-secondary w-100 mt-2"
                            >
                                Continue Shopping
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Cart;
