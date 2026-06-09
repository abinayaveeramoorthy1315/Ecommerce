import { useState } from "react";
import "./Products.css";
import { Link } from "react-router-dom";
function Products(props) {
  const [search, setSearch] = useState("");

  const [editingProduct, setEditingProduct] = useState(null);
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [stock, setStock] = useState("");
  const [category, setCategory] = useState("");
  const filteredProducts = props.products.filter(
  (p) =>
    p.title
      .toLowerCase()
      .includes(search.toLowerCase()) &&
    (category === "" ||
      p.category === category)
);

  return (
    <div className="products-container">

      <h2 className="products-title">Products</h2>

      <input
        className="search-box"
        type="text"
        placeholder="Search Product"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
      <br /><br />

<select
  value={category}
  onChange={(e) => setCategory(e.target.value)}
>
  <option value="">All Categories</option>
  <option value="electronics">
    Electronics
  </option>
  <option value="jewelery">
    Jewelery
  </option>
  <option value="men's clothing">
    Men's Clothing
  </option>
  <option value="women's clothing">
    Women's Clothing
  </option>
</select>

      {/* Update Form */}
      {editingProduct && (
        <div className="update-form">

          <h2>Update Product</h2>

          <input
            type="text"
            placeholder="Product Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />

          <input
            type="number"
            placeholder="Price"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
          />

          <input
            type="number"
            placeholder="Stock"
            value={stock}
            onChange={(e) => setStock(e.target.value)}
          />

          <button
            className="save-btn"
            onClick={() => {
              props.updateProduct(
                editingProduct.id,
                name,
                price,
                stock
              );

              setEditingProduct(null);
            }}
          >
            Save Changes
          </button>

        </div>
      )}

      <div className="products-grid">

        {filteredProducts.map((p) => (
          <div className="product-card" key={p.id}>
             <Link to={`/product/${p.id}`}>
            <img
              src={p.image}
              alt={p.title}
            />

            <h3>{p.title}</h3>
            </Link>

            <p className="price">
              ₹ {p.price}
            </p>

            {p.stock !== undefined && (
              <p>
                Stock: {p.stock}
              </p>
            )}

            {props.role === "user" && (
              <>
                <button
                  className="cart-btn"
                  onClick={() => props.addToCart(p)}
                >
                  Add To Cart
                </button>

                <button className="fav-btn">
                  Favourite
                </button>
              </>
            )}

            {props.role === "admin" && (
              <>
                <button
                  className="edit-btn"
                  onClick={() => {
                    setEditingProduct(p);
                    setName(p.title);
                    setPrice(p.price);
                    setStock(p.stock || 0);
                  }}
                >
                  Update Product
                </button>

                <button
                  className="delete-btn"
                  onClick={() => props.deleteProduct(p.id)}
                >
                  Delete Product
                </button>
              </>
            )}

          </div>
        ))}

      </div>

    </div>
  );
}

export default Products;