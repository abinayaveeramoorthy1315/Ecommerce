import { useState } from "react";
import axios from "axios";
import "./AdminDashboard.css";

function AdminDashboard(props) {
  const [title, setTitle] = useState("");
  const [price, setPrice] = useState("");
  const [image, setImage] = useState("");
  const [category, setCategory] = useState("");
  const [search, setSearch] = useState("");

  // REAL REVENUE FROM ORDERS
  const totalRevenue = props.orders?.reduce(
    (sum, o) => sum + o.total,
    0
  );

  const addNewProduct = async () => {
    if (!title || !price || !image) {
      alert("Please fill all fields");
      return;
    }

    const product = {
      title,
      price,
      image,
      category,
      description: "Added by Admin"
    };

    try {
      const res = await axios.post(
        "https://fakestoreapi.com/products",
        product
      );

      props.addProduct(res.data);

      alert("Product Added Successfully");

      setTitle("");
      setPrice("");
      setImage("");
      setCategory("");
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="admin-page">

      {/* LEFT SIDE */}
      <div className="admin-card">

        <h2>🧑‍💼 Admin Dashboard</h2>
        <p>Manage Store</p>

        <input
          type="text"
          placeholder="Product Name"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <input
          type="number"
          placeholder="Price"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
        />

        <input
          type="text"
          placeholder="Image URL"
          value={image}
          onChange={(e) => setImage(e.target.value)}
        />

        <input
          type="text"
          placeholder="Category"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        />

        <button onClick={addNewProduct}>
          ➕ Add Product
        </button>

        {/* STATS */}
        <div className="stat-box">
          <p>Total Products</p>
          <h2>{props.products?.length || 0}</h2>
        </div>

        <div className="stat-box">
          <p>Total Orders</p>
          <h2>{props.orders?.length || 0}</h2>
        </div>

        <div className="stat-box">
          <p>Revenue</p>
          <h2>₹ {totalRevenue}</h2>
        </div>

      </div>

      {/* RIGHT SIDE */}
      <div className="stats-card">

        <h3>📦 Product List</h3>

        <input
          type="text"
          placeholder="Search product..."
          onChange={(e) => setSearch(e.target.value)}
        />

        {props.products
          ?.filter((p) =>
            p.title.toLowerCase().includes(search.toLowerCase())
          )
          .map((item) => (
            <div className="product-row" key={item.id}>

              <img src={item.image} alt={item.title} />

              <div>
                <h4>{item.title}</h4>
                <p>₹ {item.price}</p>

                <button
                  onClick={() => props.deleteProduct(item.id)}
                >
                  ❌ Delete
                </button>
              </div>

            </div>
          ))}

      </div>

    </div>
  );
}

export default AdminDashboard;