
import { Link } from 'react-router-dom';

import HeroBanner from '../components/HeroBanner';
import ProductCard from '../components/ProductCard';

// import db from '../data/db.json';
import { getProducts } from '../utils/storage';

function Home() {

  const products = getProducts();
  const featuredProducts = products.slice(0, 4);

  return (
    <>

      <HeroBanner />

      <div className="container mt-5">

        {/* Category Section */}
        <div className="text-center mb-4">

          <h2 className="fw-bold">
            Shop By Category
          </h2>

          <p className="text-muted">
            Find your favourite electronics
          </p>

        </div>

        <div className="row g-3 mb-5">

          {["Mobiles", "Laptops", "Televisions", "Headphones"].map(
            (category) => (

              <div className="col-6 col-md-3" key={category}>

                <Link
                  to={`/products?category=${category}`}
                  className="card text-center shadow-sm p-4 h-100"
                >

                  <h5 className="text-primary mb-0">
                    {category}
                  </h5>

                </Link>

              </div>

            )
          )}

        </div>

        {/* Featured Products */}
        <div className="d-flex justify-content-between align-items-center mb-4">

          <h2 className="fw-bold">
            Featured Products
          </h2>

          <Link to="/products" className="btn btn-outline-primary">
            View All
          </Link>

        </div>

        <div className="row g-4">

          {featuredProducts.map((product) => (

            <div className="col-12 col-sm-6 col-lg-3" key={product.id}>

              <ProductCard product={product} />

            </div>

          ))}

        </div>

      </div>

    </>
  );
}

export default Home;
