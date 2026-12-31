
function CategoryNav() {

  const categories = [
    "All",
    "Mobiles",
    "Laptops",
    "Televisions",
    "Headphones",
    "Accessories"
  ];

  return (
    <div className="bg-white border-bottom shadow-sm">
      <div className="container">
        <div className="d-flex justify-content-center flex-wrap gap-2 py-3">

          {categories.map((category, index) => (
            <button
              key={index}
              className={`btn ${
                index === 0
                  ? "btn-primary"
                  : "btn-outline-primary"
              } btn-sm`}
            >
              {category}
            </button>
          ))}

        </div>
      </div>
    </div>
  );
}

export default CategoryNav;
