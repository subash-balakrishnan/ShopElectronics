
import { useParams, Link } from 'react-router-dom';
// import db from '../data/db.json';
import { getProducts } from '../utils/storage';
import { useDispatch } from 'react-redux';
import { addToCart } from '../redux/cartSlice';

function ProductDetails() {

    const { id } = useParams();
    const dispatch = useDispatch();

    // const product = db.products.find(
    //     (item) => item.id === Number(id)
    // );

    const products = getProducts();

    const product = products.find(
        item => String(item.id) === id
    );

    if (!product) {
        return (
            <div className="container text-center mt-5">
                <h3>Product Not Found</h3>
                <Link to="/products" className="btn btn-primary mt-3">
                    Back to Products
                </Link>
            </div>
        );
    }

    return (

        <div className="container mt-5 mb-5">

            <div className="row g-4">

                <div className="col-md-6">

                    <img
                        src={product.image}
                        alt={product.name}
                        className="img-fluid rounded shadow-sm w-100"
                    />

                </div>

                <div className="col-md-6">

                    <span className="badge bg-primary mb-3">
                        {product.category}
                    </span>

                    <h2 className="fw-bold">
                        {product.name}
                    </h2>

                    <h5 className="text-muted">
                        Brand: {product.brand}
                    </h5>

                    <p className="text-warning">
                        <i className="bi bi-star-fill"></i>
                        {" "}{product.rating} / 5
                    </p>

                    <h3 className="text-primary fw-bold">
                        ₹{product.price.toLocaleString('en-IN')}
                    </h3>

                    <p className="text-muted text-decoration-line-through">
                        ₹{product.originalPrice.toLocaleString('en-IN')}
                    </p>

                    <p>{product.description}</p>

                    <p>
                        <strong>Available Stock:</strong> {product.stock}
                    </p>

                    <button className="btn btn-warning btn-lg me-2" disabled>
                        <i className="bi bi-cart-plus"></i> Add to Cart
                    </button>

                    <button
                        className="btn btn-primary btn-lg"
                        onClick={() => dispatch(addToCart(product))}
                    >
                        <i className="bi bi-cart-plus me-2"></i>
                        Add to Cart
                    </button>

                    <Link to="/products" className="btn btn-outline-secondary btn-lg">
                        Back
                    </Link>

                    <p className="text-muted small mt-3">
                        Shopping cart functionality will be implemented
                        using Redux Toolkit in Phase 5.
                    </p>

                </div>

            </div>

        </div>

    );
}

export default ProductDetails;
