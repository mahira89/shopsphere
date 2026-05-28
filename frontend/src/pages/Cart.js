import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';

const Cart = () => {
  const { cartItems, removeFromCart, updateQuantity, getCartTotal, getCartCount } = useCart();
  const navigate = useNavigate();

  if (cartItems.length === 0) {
    return (
      <div className="empty-cart">
        <h2>Your cart is empty</h2>
        <p>Looks like you haven't added any items to your cart yet.</p>
        <button onClick={() => navigate('/')} className="btn-primary">
          Continue Shopping
        </button>
      </div>
    );
  }

  return (
    <div className="cart-container">
      <h2>Shopping Cart ({getCartCount()} items)</h2>
      
      <div className="cart-header cart-item">
        <div>Product</div>
        <div>Price</div>
        <div>Quantity</div>
        <div>Total</div>
        <div></div>
      </div>
      
      {cartItems.map(item => (
        <div key={item.productId} className="cart-item">
          <div className="cart-product-info">
            <img src={item.imageUrl} alt={item.name} className="cart-product-image" />
            <span>{item.name}</span>
          </div>
          <div>${item.price.toFixed(2)}</div>
          <div>
            <input
              type="number"
              min="1"
              max={item.stock}
              value={item.quantity}
              onChange={(e) => updateQuantity(item.productId, parseInt(e.target.value))}
              className="cart-quantity"
            />
          </div>
          <div>${(item.price * item.quantity).toFixed(2)}</div>
          <div>
            <button onClick={() => removeFromCart(item.productId)} className="remove-btn">
              Remove
            </button>
          </div>
        </div>
      ))}
      
      <div className="cart-total">
        <h3>Total: ${getCartTotal().toFixed(2)}</h3>
        <button onClick={() => navigate('/checkout')} className="btn-primary">
          Proceed to Checkout
        </button>
      </div>
    </div>
  );
};

export default Cart;
