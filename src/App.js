import { useEffect, useState } from "react";
import axios from "axios";
import Header from "./components/Header";

function App() {
  const [products, setProducts] = useState([]);
  const [cart, setCart] = useState([]);
  const [orders, setOrders] = useState([]);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [role, setRole] = useState("");
  const [reviews, setReviews] = useState({});

  // Login persistence
  useEffect(() => {
    const loginStatus = localStorage.getItem("isLoggedIn");
    const userRole = localStorage.getItem("role");

    if (loginStatus === "true") {
      setIsLoggedIn(true);
      setRole(userRole);
    }
  }, []);
  const addReview = (productId, name, text, rating) => {
  const newReview = {
    name,
    text,
    rating,
    date: new Date().toLocaleString()
  };

  setReviews({
    ...reviews,
    [productId]: [
      ...(reviews[productId] || []),
      newReview
    ]
  });
};

  // Get products
  useEffect(() => {
    getProducts();
  }, []);

  async function getProducts() {
    try {
      const res = await axios.get("https://fakestoreapi.com/products");
      setProducts(res.data);
    } catch (error) {
      console.log(error);
    }
  }

  // Cart functions
  const addToCart = (product) => {
    setCart([...cart, product]);
  };

  const removeFromCart = (index) => {
    const updatedCart = [...cart];
    updatedCart.splice(index, 1);
    setCart(updatedCart);
  };

  // Orders
  const placeOrder = () => {
    if (cart.length === 0) {
      alert("Cart is Empty");
      return;
    }

    const newOrder = {
      id: Date.now(),
      items: cart,
      total: cart.reduce((sum, item) => sum + item.price, 0),
      date: new Date().toLocaleString(),
    };

    setOrders([...orders, newOrder]);
    setCart([]);
    alert("Order Placed Successfully!");
  };

  // ✅ CANCEL ORDER (FIXED)
  const cancelOrder = (index) => {
    const updatedOrders = [...orders];
    updatedOrders.splice(index, 1);
    setOrders(updatedOrders);
  };

  // Admin product functions
  const addProduct = (newProduct) => {
    setProducts([...products, newProduct]);
  };

  const deleteProduct = (id) => {
    const updatedProducts = products.filter(
      (product) => product.id !== id
    );
    setProducts(updatedProducts);
  };

  const updateProduct = (id, name, price, stock) => {
    const updatedProducts = products.map((product) =>
      product.id === id
        ? {
            ...product,
            title: name,
            price: Number(price),
            stock: Number(stock),
          }
        : product
    );

    setProducts(updatedProducts);
  };
  

  return (
    <div>
      <Header
        products={products}
        cart={cart}
        orders={orders}
        addToCart={addToCart}
        removeFromCart={removeFromCart}
        addProduct={addProduct}
        deleteProduct={deleteProduct}
        updateProduct={updateProduct}
        isLoggedIn={isLoggedIn}
        setIsLoggedIn={setIsLoggedIn}
        role={role}
        setRole={setRole}
        placeOrder={placeOrder}
        cancelOrder={cancelOrder}
        reviews={reviews}
        addReview={addReview}
      />
    </div>
  );
}

export default App;