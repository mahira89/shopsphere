import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';

const ProductDetail = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);
  const { addToCart } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    fetchProduct();
  }, [id]);

  const fetchProduct = async () => {
    try {
      const response = await axios.get(`http://localhost:5000/api/products/${id}`);
      setProduct(response.data);
    } catch (error) {
      toast.error('Product not found');
      navigate('/');
    } finally {
      setLoading(false);
    }
  };

  const handleAddToCart = () => {
    if (!user) {
      toast.error('Please login to add items to cart');
      navigate('/login');
      return;
    }
    
    if (quantity > product.stock) {
      toast.error(`Only ${product.stock} items available`);
      return;
    }
    addToCart(product, quantity);
    toast.success(`Added ${quantity} x ${product.name} to cart`);
  };

  if (loading) return <div className="loading">Loading product details...</div>;
  if (!product) return null;

  return (
    <div className="product-detail">
      <div className="product-detail-image">
        <img src={product.imageUrl} alt={product.name} />
      </div>
      <div className="product-detail-info">
        <h1>{product.name}</h1>
        <p className="category">Category: {product.category}</p>
        <p className="price">${product.price.toFixed(2)}</p>
        <div className="stock-info">
          <p>Stock: {product.stock} units</p>
          {product.stock > 0 && product.stock < 10 && (
            <p className="low-stock">⚠️ Only {product.stock} left! Order soon.</p>
          )}
        </div>
        <div className="description">
          <h3>Description</h3>
          <p>{product.description}</p>
        </div>
        {product.stock > 0 && (
          <div className="quantity-selector">
            <label>Quantity:</label>
            <input
              type="number"
              min="1"
              max={product.stock}
              value={quantity}
              onChange={(e) => setQuantity(Math.min(product.stock, Math.max(1, parseInt(e.target.value) || 1)))}
            />
            <button onClick={handleAddToCart} className="btn-primary">
              Add to Cart
            </button>
          </div>
        )}
        <button onClick={() => navigate('/')} className="btn-secondary">
          Continue Shopping
        </button>
      </div>
    </div>
  );
};

export default ProductDetail;
