
import { Link } from 'react-router-dom';

function Footer() {
  return (
    <footer className="bg-dark text-white mt-5 py-4">

      <div className="container">

        <div className="row">

          <div className="col-md-4 mb-3">

            <h4 className="fw-bold text-warning">
              <i className="bi bi-shop me-2"></i>
              ShopElectronics
            </h4>

            <p className="text-secondary">
              Your one-stop destination for
              quality electronic products.
            </p>

          </div>

          <div className="col-md-4 mb-3">

            <h5>Quick Links</h5>

            <ul className="list-unstyled">
              <li><Link to="/" className="text-white-50">Home</Link></li>
              <li><Link to="/products" className="text-white-50">Products</Link></li>
              <li><Link to="/login" className="text-white-50">Login</Link></li>
              <li><Link to="/register" className="text-white-50">Register</Link></li>
            </ul>

          </div>

          <div className="col-md-4 mb-3">

            <h5>Contact Us</h5>

            <p className="text-secondary mb-1">
              <i className="bi bi-envelope me-2"></i>
              support@shopelectronics.com
            </p>

            <p className="text-secondary">
              <i className="bi bi-telephone me-2"></i>
              +91 98765 43210
            </p>

          </div>

        </div>

        <hr className="border-secondary" />

        <div className="text-center text-secondary">
          © 2026 ShopElectronics. All Rights Reserved.
        </div>

      </div>
    </footer>
  );
}

export default Footer;
