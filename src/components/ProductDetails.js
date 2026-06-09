import { useParams, useNavigate } from "react-router-dom";
import { useState } from "react";
import "./ProductDetails.css";

function ProductDetails(props) {
  const { id } = useParams();
  const navigate = useNavigate();

  const product = props.products.find(
    (p) => p.id === Number(id)
  );

  const [name, setName] = useState("");
  const [comment, setComment] = useState("");
  const [rating, setRating] = useState(5);

  if (!product) {
    return <h2>Product Not Found</h2>;
  }

  const handleReviewSubmit = () => {
    if (!name || !comment) {
      alert("Please fill all fields");
      return;
    }

    props.addReview(product.id, name, comment, rating);

    setName("");
    setComment("");
    setRating(5);
  };

  return (
    <div className="details-page">

      <div className="details-card">

        {/* IMAGE */}
        <div className="image-section">
          <img src={product.image} alt={product.title} />
        </div>

        {/* INFO */}
        <div className="info-section">

          <h1>{product.title}</h1>

          <p className="category">
            Category: {product.category}
          </p>

          <h2 className="price">₹ {product.price}</h2>

          <p className="stock">In Stock</p>

          <p className="description">
            {product.description}
          </p>

          <div className="btn-group">

            <button
              className="cart-btn"
              onClick={() => props.addToCart(product)}
            >
              Add To Cart
            </button>

            <button
              className="buy-btn"
              onClick={() => {
                props.addToCart(product);
                navigate("/checkout");
              }}
            >
              Buy Now
            </button>

          </div>

          {/* ⭐ REVIEW SECTION */}
          <div className="review-section">

            <h3>⭐ Write Review</h3>

            <input
              type="text"
              placeholder="Your Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />

            <textarea
              placeholder="Write your comment..."
              value={comment}
              onChange={(e) => setComment(e.target.value)}
            />

            <select
              value={rating}
              onChange={(e) => setRating(e.target.value)}
            >
              <option value="5">⭐⭐⭐⭐⭐</option>
              <option value="4">⭐⭐⭐⭐</option>
              <option value="3">⭐⭐⭐</option>
              <option value="2">⭐⭐</option>
              <option value="1">⭐</option>
            </select>

            <button
              className="review-btn"
              onClick={handleReviewSubmit}
            >
              Submit Review
            </button>
          </div>

          {/* 💬 REVIEW LIST */}
          <div className="review-list">

            <h3>💬 Customer Reviews</h3>

            {props.reviews?.[product.id]?.length > 0 ? (
              props.reviews[product.id].map((r, i) => (
                <div className="review-card" key={i}>
                  <h4>👤 {r.name}</h4>
                  <p>⭐ Rating: {r.rating}</p>
                  <p>💬 {r.text}</p>
                  <small>{r.date}</small>
                </div>
              ))
            ) : (
              <p>No reviews yet</p>
            )}

          </div>

        </div>

      </div>

    </div>
  );
}

export default ProductDetails;