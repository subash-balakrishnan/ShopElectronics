
import { Link } from 'react-router-dom';
import { getProducts, getUsers, getOrders } from '../utils/storage';

function AdminDashboard() {
    const products = getProducts();

    const customers = getUsers().filter(
        user => user.role === 'CUSTOMER'
    );

    const orders = getOrders();

    const totalSales = orders
        .filter(order => order.orderStatus !== 'Cancelled')
        .reduce((total, order) => total + order.total, 0);

    const cards = [
        {
            title: 'Total Products',
            count: products.length,
            icon: 'bi-box-seam',
            color: 'primary',
            link: '/admin/products'
        },
        {
            title: 'Total Customers',
            count: customers.length,
            icon: 'bi-people',
            color: 'success',
            link: '/admin/customers'
        },
        {
            title: 'Total Orders',
            count: orders.length,
            icon: 'bi-cart-check',
            color: 'warning',
            link: '/admin/orders'
        },
        {
            title: 'Total Sales',
            count: `₹${totalSales.toLocaleString('en-IN')}`,
            icon: 'bi-currency-rupee',
            color: 'info',
            link: '/admin/orders'
        }
    ];

    return (
        <div className="container-fluid py-4">
            <h2 className="mb-2">Admin Dashboard</h2>

            <p className="text-muted mb-4">
                Welcome to ShopElectronics Administration.
            </p>

            <div className="row">
                {cards.map(card => (
                    <div className="col-md-6 col-xl-3 mb-4" key={card.title}>
                        <div className="card shadow-sm h-100">
                            <div className="card-body">
                                <div className="d-flex justify-content-between align-items-center">
                                    <div>
                                        <p className="text-muted mb-2">
                                            {card.title}
                                        </p>

                                        <h3 className="fw-bold">
                                            {card.count}
                                        </h3>
                                    </div>

                                    <i className={`bi ${card.icon} fs-1 text-${card.color}`}></i>
                                </div>

                                <Link
                                    to={card.link}
                                    className="btn btn-outline-primary btn-sm mt-3"
                                >
                                    View Details
                                </Link>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            <div className="card shadow-sm">
                <div className="card-body">
                    <h5>Administration Modules</h5>

                    <div className="d-flex flex-wrap gap-2 mt-3">
                        <Link to="/admin/products" className="btn btn-primary">
                            <i className="bi bi-box-seam me-2"></i>
                            Manage Products
                        </Link>

                        <Link to="/admin/customers" className="btn btn-success">
                            <i className="bi bi-people me-2"></i>
                            Manage Customers
                        </Link>

                        <Link to="/admin/orders" className="btn btn-warning">
                            <i className="bi bi-cart-check me-2"></i>
                            Manage Orders
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default AdminDashboard;
