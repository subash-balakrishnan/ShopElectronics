
import { useState } from 'react';
import {
    getProducts,
    saveProducts
} from '../utils/storage';
import ConfirmDialog from '../components/ConfirmDialog';

const emptyProduct = {
    name: '',
    category: '',
    brand: '',
    price: '',
    originalPrice: '',
    stock: '',
    rating: '',
    description: '',
    image: ''
};

function AdminProducts() {
    const [products, setProducts] = useState(() => getProducts());
    const [formData, setFormData] = useState(emptyProduct);
    const [editId, setEditId] = useState(null);
    const [message, setMessage] = useState('');

    const [showConfirm, setShowConfirm] = useState(false);
    const [selectedProductId, setSelectedProductId] = useState(null);

    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData(previous => ({
            ...previous,
            [name]: value
        }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        const productData = {
            ...formData,
            id: editId || Date.now(),
            price: Number(formData.price),
            originalPrice: Number(formData.originalPrice),
            stock: Number(formData.stock),
            rating: Number(formData.rating)
        };

        let updatedProducts;

        if (editId) {
            updatedProducts = products.map(product =>
                product.id === editId ? productData : product
            );

            setMessage('Product updated successfully!');
        } else {
            updatedProducts = [...products, productData];

            setMessage('Product added successfully!');
        }

        setProducts(updatedProducts);
        saveProducts(updatedProducts);

        setFormData(emptyProduct);
        setEditId(null);
    };

    const handleEdit = (product) => {
        setEditId(product.id);

        setFormData({
            name: product.name,
            category: product.category,
            brand: product.brand,
            price: String(product.price),
            originalPrice: String(product.originalPrice),
            stock: String(product.stock),
            rating: String(product.rating),
            description: product.description,
            image: product.image
        });

        setMessage('');
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    // const handleDelete = (id) => {
    //     const confirmed = window.confirm(
    //         'Are you sure you want to delete this product?'
    //     );

    //     if (!confirmed) return;

    //     const updatedProducts = products.filter(
    //         product => product.id !== id
    //     );

    //     setProducts(updatedProducts);
    //     saveProducts(updatedProducts);

    //     setMessage('Product deleted successfully!');

    //     if (editId === id) {
    //         setEditId(null);
    //         setFormData(emptyProduct);
    //     }
    // };

    // Step 1: Open confirmation dialog
    const handleDelete = (id) => {
        setSelectedProductId(id);
        setShowConfirm(true);
    };

    // Step 2: Delete product after confirmation
    const handleDeleteConfirmed = () => {

        const updatedProducts = products.filter(
            product => product.id !== selectedProductId
        );

        setProducts(updatedProducts);
        saveProducts(updatedProducts);

        setMessage('Product deleted successfully!');

        if (editId === selectedProductId) {
            setEditId(null);
            setFormData(emptyProduct);
        }

        setShowConfirm(false);
        setSelectedProductId(null);
    };

    // Step 3: Cancel deletion
    const handleCancelDelete = () => {
        setShowConfirm(false);
        setSelectedProductId(null);
    };

    const cancelEdit = () => {
        setEditId(null);
        setFormData(emptyProduct);
        setMessage('');
    };

    return (
        <div className="container-fluid py-4">
            <h2 className="mb-4">Product Management</h2>

            {message && (
                <div className="alert alert-success">
                    {message}
                </div>
            )}

            {/* Product Form */}
            <div className="card shadow-sm mb-4">
                <div className="card-header">
                    <h5 className="mb-0">
                        {editId ? 'Edit Product' : 'Add New Product'}
                    </h5>
                </div>

                <div className="card-body">
                    <form onSubmit={handleSubmit}>
                        <div className="row">

                            <div className="col-md-6 mb-3">
                                <label className="form-label">Product Name</label>
                                <input
                                    type="text"
                                    name="name"
                                    className="form-control"
                                    value={formData.name}
                                    onChange={handleChange}
                                    required
                                />
                            </div>

                            <div className="col-md-6 mb-3">
                                <label className="form-label">Category</label>
                                <select
                                    name="category"
                                    className="form-select"
                                    value={formData.category}
                                    onChange={handleChange}
                                    required
                                >
                                    <option value="">Select Category</option>
                                    <option value="Laptop">Laptop</option>
                                    <option value="Mobile">Mobile</option>
                                    <option value="Headphones">Headphones</option>
                                    <option value="Television">Television</option>
                                    <option value="Accessories">Accessories</option>
                                    <option value="Speaker">Speaker</option>
                                </select>
                            </div>

                            <div className="col-md-6 mb-3">
                                <label className="form-label">Brand</label>
                                <input
                                    type="text"
                                    name="brand"
                                    className="form-control"
                                    value={formData.brand}
                                    onChange={handleChange}
                                    required
                                />
                            </div>

                            <div className="col-md-3 mb-3">
                                <label className="form-label">Selling Price</label>
                                <input
                                    type="number"
                                    name="price"
                                    min="0"
                                    className="form-control"
                                    value={formData.price}
                                    onChange={handleChange}
                                    required
                                />
                            </div>

                            <div className="col-md-3 mb-3">
                                <label className="form-label">Original Price</label>
                                <input
                                    type="number"
                                    name="originalPrice"
                                    min="0"
                                    className="form-control"
                                    value={formData.originalPrice}
                                    onChange={handleChange}
                                    required
                                />
                            </div>

                            <div className="col-md-3 mb-3">
                                <label className="form-label">Stock</label>
                                <input
                                    type="number"
                                    name="stock"
                                    min="0"
                                    className="form-control"
                                    value={formData.stock}
                                    onChange={handleChange}
                                    required
                                />
                            </div>

                            <div className="col-md-3 mb-3">
                                <label className="form-label">Rating</label>
                                <input
                                    type="number"
                                    name="rating"
                                    min="0"
                                    max="5"
                                    step="0.1"
                                    className="form-control"
                                    value={formData.rating}
                                    onChange={handleChange}
                                    required
                                />
                            </div>

                            <div className="col-12 mb-3">
                                <label className="form-label">Image URL</label>
                                <input
                                    type="url"
                                    name="image"
                                    className="form-control"
                                    value={formData.image}
                                    onChange={handleChange}
                                    placeholder="https://example.com/product.jpg"
                                    required
                                />
                            </div>

                            <div className="col-12 mb-3">
                                <label className="form-label">Description</label>
                                <textarea
                                    name="description"
                                    className="form-control"
                                    rows="3"
                                    value={formData.description}
                                    onChange={handleChange}
                                    required
                                />
                            </div>
                        </div>

                        <button type="submit" className="btn btn-primary">
                            {editId ? 'Update Product' : 'Add Product'}
                        </button>

                        {editId && (
                            <button
                                type="button"
                                className="btn btn-secondary ms-2"
                                onClick={cancelEdit}
                            >
                                Cancel
                            </button>
                        )}
                    </form>
                </div>
            </div>

            {/* Product List */}
            <div className="card shadow-sm">
                <div className="card-header">
                    <h5 className="mb-0">
                        Product List ({products.length})
                    </h5>
                </div>

                <div className="card-body table-responsive">
                    <table className="table table-bordered table-hover align-middle">
                        <thead className="table-dark">
                            <tr>
                                <th>ID</th>
                                <th>Image</th>
                                <th>Name</th>
                                <th>Category</th>
                                <th>Brand</th>
                                <th>Price</th>
                                <th>Stock</th>
                                <th>Actions</th>
                            </tr>
                        </thead>

                        <tbody>
                            {products.map(product => (
                                <tr key={product.id}>
                                    <td>{product.id}</td>

                                    <td>
                                        <img
                                            src={product.image}
                                            alt={product.name}
                                            width="55"
                                            height="55"
                                            style={{ objectFit: 'contain' }}
                                        />
                                    </td>

                                    <td>{product.name}</td>
                                    <td>{product.category}</td>
                                    <td>{product.brand}</td>
                                    <td>₹{product.price.toLocaleString('en-IN')}</td>
                                    <td>{product.stock}</td>

                                    <td>
                                        <button
                                            className="btn btn-warning btn-sm me-2"
                                            onClick={() => handleEdit(product)}
                                        >
                                            <i className="bi bi-pencil"></i>
                                        </button>

                                        <button
                                            className="btn btn-danger btn-sm"
                                            onClick={() => handleDelete(product.id)}
                                        >
                                            <i className="bi bi-trash"></i>
                                        </button>
                                    </td>
                                </tr>
                            ))}

                            {products.length === 0 && (
                                <tr>
                                    <td colSpan="8" className="text-center">
                                        No products available.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
            
            <ConfirmDialog
                show={showConfirm}
                title="Delete Product"
                message="Are you sure you want to delete this product?"
                onConfirm={handleDeleteConfirmed}
                onCancel={handleCancelDelete}
            />
        </div>
    );
}

export default AdminProducts;
