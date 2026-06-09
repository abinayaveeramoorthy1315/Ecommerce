import "./Orders.css";

import "./Orders.css";

function Orders(props) {

  return (
    <div className="orders-container">

      <h1 className="orders-title">
        My Orders
      </h1>

      {props.orders.length === 0 ? (
        <h2>No Orders Found</h2>
      ) : (
        props.orders.map((order, index) => (
          <div
            className="order-card"
            key={index}
          >
            <img
              src={order.image}
              alt={order.title}
            />

            <div className="order-details">

              <h3>{order.title}</h3>

              <p className="order-price">
                ₹ {order.price}
              </p>

              <p>
                Order ID: ORD{1000 + index}
              </p>

              <p className="status">
                🟢 Delivered
              </p>

              <p>
                Delivery Date: 12 June 2026
              </p>

              <div className="order-actions">

                <button
                  className="track-btn"
                  onClick={() =>
                    alert(
                      "Your order is out for delivery 🚚"
                    )
                  }
                >
                  Track Order
                </button>

                <button
                  className="invoice-btn"
                  onClick={() =>
                    alert(
                      "Invoice Download Started 📄"
                    )
                  }
                >
                  Download Invoice
                </button>

                <button
                  className="cancel-btn"
                  onClick={() =>
                    props.cancelOrder(index)
                  }
                >
                  Cancel Order
                </button>

              </div>

            </div>
          </div>
        ))
      )}

    </div>
  );
}

export default Orders;