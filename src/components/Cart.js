import "./Cart.css";
import { Link } from "react-router-dom";

function Cart(props) {
  const total = props.cart.reduce(
    (sum, item) => sum + item.price,
    0
  );

  return (
    <div className="cart-container">

      <div className="cart-header">
        <h2>🛒 Your Cart</h2>
        <p>{props.cart.length} items</p>
      </div>

      {props.cart.length === 0 ? (
        <div className="empty-cart">
          <h3>🛒 Cart is Empty</h3>
          <p>Add some products to continue shopping</p>

          <Link to="/products">
            <button className="shop-btn">
              🛍️ Go to Products
            </button>
          </Link>
        </div>
      ) : (
        <>
          <div className="cart-items">

            {props.cart.map((item, index) => (
              <div className="cart-item" key={index}>

                <img
                  src={item.image}
                  alt={item.title}
                />

                <div className="cart-info">
                  <h3>{item.title}</h3>

                  <p className="price">₹ {item.price}</p>

                  <button
                    className="remove-btn"
                    onClick={() =>
                      props.removeFromCart(index)
                    }
                  >
                    ❌ Remove
                  </button>
                </div>

              </div>
            ))}

          </div>

          <div className="cart-summary">

            <h3>
              Total Amount: ₹ {total.toFixed(2)}
            </h3>

            <Link to="/checkout">
              <button className="order-btn">
                🧾 Proceed To Checkout
              </button>
            </Link>

          </div>
        </>
      )}

    </div>
  );
}

export default Cart;