import {
  BrowserRouter,
  Routes,
  Route,
  Link,
  Navigate
} from "react-router-dom";

import "./Header.css";
import Home from "./Home";
import Products from "./Products";
import Cart from "./Cart";
import Login from "./Login";
import AdminDashboard from "./AdminDashboard";
import ProductDetails from "./ProductDetails";
import Orders from "./Orders";
import Checkout from "./Checkout";

function Header(props) {
  return (
    <BrowserRouter>

      {/* NAVBAR */}
      {props.isLoggedIn && (
        <div className="navbar">
          <ul>

            <li><Link to="/products">Products</Link></li>

            {/* USER ONLY MENU */}
            {props.role === "user" && (
              <>
                <li><Link to="/orders">Orders</Link></li>

                <li>
                  <Link to="/cart">
                    Cart ({props.cart.length})
                  </Link>
                </li>

                <li><Link to="/checkout">Checkout</Link></li>
              </>
            )}

            {/* ADMIN ONLY MENU */}
            {props.role === "admin" && (
              <li><Link to="/admin">Admin Dashboard</Link></li>
            )}

            <li>
              <button
                onClick={() => {
                  props.setIsLoggedIn(false);
                  props.setRole("");
                  localStorage.removeItem("token");
                }}
              >
                Logout
              </button>
            </li>

          </ul>
        </div>
      )}

      <Routes>

        {/* LOGIN */}
        <Route
          path="/"
          element={
            <Login
              setIsLoggedIn={props.setIsLoggedIn}
              setRole={props.setRole}
            />
          }
        />

        {/* ADMIN DASHBOARD */}
        <Route
          path="/admin"
          element={
            props.role === "admin" ? (
              <AdminDashboard addProduct={props.addProduct} />
            ) : (
              <Navigate to="/" />
            )
          }
        />

        {/* PRODUCTS (BOTH CAN SEE) */}
        <Route
          path="/products"
          element={
            props.isLoggedIn ? (
              <Products
                products={props.products}
                addToCart={props.addToCart}
                role={props.role}
                deleteProduct={props.deleteProduct}
                updateProduct={props.updateProduct}
              />
            ) : (
              <Navigate to="/" />
            )
          }
        />

        {/* PRODUCT DETAILS */}
        <Route
          path="/product/:id"
          element={
            <ProductDetails
              products={props.products}
              addToCart={props.addToCart}
              reviews={props.reviews}
              addReview={props.addReview}
            />
          }
        />

        {/* CART (USER ONLY) */}
        <Route
          path="/cart"
          element={
            props.role === "user" ? (
              <Cart
                cart={props.cart}
                removeFromCart={props.removeFromCart}
                placeOrder={props.placeOrder}
              />
            ) : (
              <Navigate to="/admin" />
            )
          }
        />

        {/* ORDERS (USER ONLY) */}
        <Route
          path="/orders"
          element={
            props.role === "user" ? (
              <Orders
                orders={props.orders}
                cancelOrder={props.cancelOrder}
              />
            ) : (
              <Navigate to="/admin" />
            )
          }
        />

        {/* CHECKOUT (USER ONLY) */}
        <Route
          path="/checkout"
          element={
            props.role === "user" ? (
              <Checkout
                cart={props.cart}
                placeOrder={props.placeOrder}
              />
            ) : (
              <Navigate to="/admin" />
            )
          }
        />

        {/* HOME */}
        <Route path="/home" element={<Home />} />

      </Routes>

    </BrowserRouter>
  );
}

export default Header;