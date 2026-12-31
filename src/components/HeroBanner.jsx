
import { Link } from 'react-router-dom';

function HeroBanner() {
  return (
    <div className="container mt-4">

      <div className="row align-items-center bg-dark text-white rounded-4 p-4 p-md-5">

        <div className="col-md-7">

          <span className="badge bg-warning text-dark mb-3">
            Special Electronics Sale
          </span>

          <h1 className="display-5 fw-bold">
            Upgrade Your Technology
          </h1>

          <p className="lead text-light">
            Discover the latest smartphones, laptops,
            headphones and electronic accessories
            at amazing prices.
          </p>

          <Link to="/products" className="btn btn-warning btn-lg mt-2">
            Shop Now <i className="bi bi-arrow-right"></i>
          </Link>

        </div>

        <div className="col-md-5 text-center mt-4 mt-md-0">

          <i className="bi bi-laptop display-1 text-warning"></i>
          <i className="bi bi-phone display-3 ms-3 text-info"></i>

          <h5 className="mt-3">
            Technology at Your Fingertips
          </h5>

        </div>

      </div>
    </div>
  );
}

export default HeroBanner;
