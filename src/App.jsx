
import {
  Routes,
  Route
} from 'react-router-dom';

import Navbar from './components/Navbar';
import CategoryNav from './components/CategoryNav';
import Footer from './components/Footer';
import ProtectedRoute from './components/ProtectedRoute';

import Home from './pages/Home';
import Products from './pages/Products';
import ProductDetails from './pages/ProductDetails';
import Login from './pages/Login';
import Register from './pages/Register';
import Profile from './pages/Profile';

import AdminLogin from './admin/AdminLogin';
import AdminDashboard from './admin/AdminDashboard';
import Cart from './pages/Cart';
import Checkout from './pages/Checkout';
import MyOrders from './pages/MyOrders';
import OrderSuccess from './pages/OrderSuccess';

import AdminProducts from './admin/AdminProducts';
import AdminCustomers from './admin/AdminCustomers';
import AdminOrders from './admin/AdminOrders';

function App() {

  return (

    <>

      <Navbar />

      <CategoryNav />

      <Routes>

        {/* Public Routes */}

        <Route path="/" element={<Home />} />

        <Route path="/products" element={<Products />} />

        <Route path="/product/:id" element={<ProductDetails />} />

        <Route path="/login" element={<Login />} />

        <Route path="/register" element={<Register />} />

        <Route path="/admin/login" element={<AdminLogin />} />

        <Route path="/cart" element={<Cart />} />


        {/* Customer Protected Routes */}

        <Route element={<ProtectedRoute allowedRole="CUSTOMER" />}>

          <Route path="/profile" element={<Profile />} />
          <Route path="/checkout" element={<Checkout />} />
          <Route path="/orders" element={<MyOrders />} />
          <Route path="/order-success" element={<OrderSuccess />} />

        </Route>


        {/* Admin Protected Routes */}

        <Route element={<ProtectedRoute allowedRole="ADMIN" />}>
          <Route
            path="/admin/dashboard"
            element={<AdminDashboard />}
          />

          <Route
            path="/admin/products"
            element={<AdminProducts />}
          />

          <Route
            path="/admin/customers"
            element={<AdminCustomers />}
          />

          <Route
            path="/admin/orders"
            element={<AdminOrders />}
          />
        </Route>

        {/* 404 Page */}

        <Route
          path="*"
          element={
            <div className="container text-center mt-5 mb-5">
              <h2>404 - Page Not Found</h2>
            </div>
          }
        />

      </Routes>

      <Footer />

    </>

  );

}

export default App;
