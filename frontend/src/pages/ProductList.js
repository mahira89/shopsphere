import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import toast from 'react-hot-toast';

const ProductList = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const { addToCart } = useCart();

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const response = await axios.get('http://localhost:5000/api/products');
      setProducts(response.data);
    } catch (error) {
      toast.error('Failed to fetch products');
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div className="loading">Loading products...</div>;

  return (
    <div>
      <h1>Welcome to ShopSphere</h1>
      <p>Discover our amazing products below!</p>
      
      <div className="products-grid">
        {products.map(product => (
          <div key={product._id} className="product-card">
            <img src={product.imageUrl} alt={product.name} />
            <h3>{product.name}</h3>
            <p className="category">{product.category}</p>
            <p className="description">{product.description.substring(0, 100)}...</p>
            <p className="price">${product.price.toFixed(2)}</p>
            <p className={`stock ${product.stock === 0 ? 'out-of-stock' : ''}`}>
              {product.stock === 0 ? 'Out of Stock' : `In Stock: ${product.stock}`}
            </p>
            <div className="product-actions">
              <Link to={`/product/${product._id}`} className="btn-secondary">View Details</Link>
              <button 
                onClick={() => addToCart(product)} 
                className="btn-primary"
                disabled={product.stock === 0}
              >
                Add to Cart
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProductList;
