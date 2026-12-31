
import { Link } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { addToCart } from '../redux/cartSlice';


function ProductCard({ product }) {

    const dispatch = useDispatch();

    return (
        <div className="card h-100 shadow-sm border-0">

            <img
                src={product.image}
                className="card-img-top product-image"
                alt={product.name}
            />

            <div className="card-body d-flex flex-column">

                <span className="badge bg-primary align-self-start mb-2">
                    {product.category}
                </span>

                <h5 className="card-title">
                    {product.name}
                </h5>

                <p className="text-warning mb-2">
                    <i className="bi bi-star-fill"></i>
                    {" "}{product.rating} / 5
                </p>

                <div className="mb-3">

                    <span className="fw-bold fs-5 text-primary">
                        ₹{product.price.toLocaleString('en-IN')}
                    </span>

                    <span className="text-muted text-decoration-line-through ms-2">
                        ₹{product.originalPrice.toLocaleString('en-IN')}
                    </span>

                </div>

                <p className="text-muted small">
                    Available Stock: {product.stock}
                </p>

                <Link
                    to={`/product/${product.id}`}
                    className="btn btn-outline-primary mt-auto"
                >
                    View Details
                </Link>

                <button
                    className="btn btn-primary w-100 mt-2"
                    onClick={() => dispatch(addToCart(product))}
                >
                    <i className="bi bi-cart-plus me-2"></i>
                    Add to Cart
                </button>

            </div>

        </div>
    );
}

export default ProductCard;
