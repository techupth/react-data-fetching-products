import { useState, useEffect } from "react";
import axios from "axios"; 
import "./App.css";

function App() {

  const [products, setProducts] = useState([]);
  const [status, setStatus] = useState("idle");



    useEffect(() => {
    const getProducts = async () => {
      try {
        setStatus("loading");
        const response = await axios.get("http://localhost:4001/products");
        setProducts(response.data.data);
        setStatus("complete");
      } catch (error) {
        console.error("Error fetching products:", error);
        setStatus("failed");
      }
    };

    getProducts();
  }, []);

  const handleDelete = async (productId) => {
    try {
      await axios.delete(`http://localhost:4001/products/${productId}`);
      const updatedProducts = products.filter((item) => item.id !== productId);
      setProducts(updatedProducts);
    } catch (error) {
      console.error("Error deleting product:", error);
    }
  };

  return (
    <div className="App">
      <div className="app-wrapper">
        <h1 className="app-title">Products</h1>
      </div>

      {status === "loading" && <h1>Loading...</h1>}
      {status === "failed" && <h1>Fetching Error...</h1>}
      {status === "complete" && (
       <div className="product-list">
         {products.map((product) => (
        <div className="product" key={product.id}>
          <div className="product-preview">
            <img
              src={product.image}
              alt={product.name}
              width="350"
              height="350"
            />
          </div>
          <div className="product-detail">
            <h1>Product name: {product.name}</h1>
            <h2>Product price: {product.price} Baht</h2>
            <p>Product description: {product.description}</p>
          </div>

           <button
              className="delete-button"
              onClick={() => handleDelete(product.id)}
            >
              x
            </button>
        </div>
         ))}
      </div>
      )}
    </div>
  );
}

export default App;
