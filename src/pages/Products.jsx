
import { useState, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';

import ProductCard from '../components/ProductCard';
// import db from '../data/db.json';
import { getProducts } from '../utils/storage';

function Products() {

  const [search, setSearch] = useState('');

  const [searchParams, setSearchParams] = useSearchParams();

  const selectedCategory = searchParams.get('category') || 'All';
  const products = getProducts();

  const categories = [
    'All',
    'Mobiles',
    'Laptops',
    'Televisions',
    'Headphones',
    'Accessories'
  ];

  // Search and filter products
  const filteredProducts = useMemo(() => {

    return products.filter((product) => {

      const matchesSearch =
        product.name.toLowerCase().includes(search.toLowerCase()) ||
        product.brand.toLowerCase().includes(search.toLowerCase());

      const matchesCategory =
        selectedCategory === 'All' ||
        product.category === selectedCategory;

      return matchesSearch && matchesCategory;

    });

  }, [search, selectedCategory]);

  return (

    <div className="container mt-5 mb-5">

      <h2 className="fw-bold mb-4">
        Our Electronics Products
      </h2>

      {/* Search */}
      <div className="row mb-4">

        <div className="col-md-6">

          <input
            type="text"
            className="form-control"
            placeholder="Search by product name or brand..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

        </div>

      </div>

      {/* Category Filter */}
      <div className="d-flex flex-wrap gap-2 mb-4">

        {categories.map((category) => (

          <button
            key={category}
            className={`btn ${selectedCategory === category
              ? 'btn-primary'
              : 'btn-outline-primary'
              }`}
            onClick={() => {
              if (category === 'All') {
                setSearchParams({});
              } else {
                setSearchParams({ category });
              }
            }}
          >
            {category}
          </button>

        ))}

      </div>

      {/* Product Count */}
      <p className="text-muted">
        Showing {filteredProducts.length} products
      </p>

      {/* Product Listing */}
      <div className="row g-4">

        {filteredProducts.length > 0 ? (

          filteredProducts.map((product) => (

            <div className="col-12 col-sm-6 col-lg-3" key={product.id}>

              <ProductCard product={product} />

            </div>

          ))

        ) : (

          <div className="col-12 text-center py-5">

            <i className="bi bi-search display-4 text-muted"></i>

            <h4 className="mt-3">
              No Products Found
            </h4>

            <p className="text-muted">
              Try another product name or category.
            </p>

          </div>

        )}

      </div>

    </div>

  );
}

export default Products;
