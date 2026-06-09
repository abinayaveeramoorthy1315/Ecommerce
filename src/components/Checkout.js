import { useState } from "react";
import "./Checkout.css";

function Checkout(props) {

  const [name, setName] = useState("");
  const [address, setAddress] = useState("");
  const [payment, setPayment] = useState("COD");

  const total = props.cart.reduce(
    (sum, item) => sum + item.price,
    0
  );

  const handleOrder = () => {

    if (!name || !address) {
      alert("Please fill all details");
      return;
    }

    props.placeOrder();

    alert(
      `Order Confirmed!\nName: ${name}\nPayment: ${payment}`
    );
  };

  return (
    <div className="checkout-container">

      <h2>Checkout</h2>

      <input
        type="text"
        placeholder="Enter Name"
        value={name}
        onChange={(e) =>
          setName(e.target.value)
        }
      />

      <br /><br />

      <textarea
        placeholder="Enter Address"
        value={address}
        onChange={(e) =>
          setAddress(e.target.value)
        }
      />

      <br /><br />

      <select
        value={payment}
        onChange={(e) =>
          setPayment(e.target.value)
        }
      >
        <option value="COD">
          Cash On Delivery
        </option>

        <option value="UPI">
          UPI
        </option>

        <option value="Card">
          Credit/Debit Card
        </option>
      </select>

      <h3>
        Total: ₹ {total.toFixed(2)}
      </h3>

      <button onClick={handleOrder}>
        Confirm Order
      </button>

    </div>
  );
}

export default Checkout;