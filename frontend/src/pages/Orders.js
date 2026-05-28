import React, { useState, useEffect } from 'react';
import axios from 'axios';
import toast from 'react-hot-toast';

const Orders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedOrder, setSelectedOrder] = useState(null);

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    try {
      const response = await axios.get('http://localhost:5000/api/orders/myorders');
      setOrders(response.data);
    } catch (error) {
      toast.error('Failed to fetch orders');
    } finally {
      setLoading(false);
    }
  };

  const getStatusColor = (status) => {
    const colors = {
      pending: '#f39c12',
      processing: '#3498db',
      shipped: '#9b59b6',
      delivered: '#27ae60',
      cancelled: '#e74c3c'
    };
    return colors[status] || '#95a5a6';
  };

  if (loading) return <div className="loading">Loading orders...</div>;

  if (orders.length === 0) {
    return (
      <div className="empty-orders">
        <h2>No orders yet</h2>
        <p>Start shopping to see your orders here!</p>
        <button onClick={() => window.location.href = '/'} className="btn-primary">
          Start Shopping
        </button>
      </div>
    );
  }

  return (
    <div className="orders-container">
      <h2>My Orders</h2>
      <div className="orders-list">
        {orders.map(order => (
          <div key={order._id} className="order-card">
            <div className="order-header">
              <div>
                <strong>Order #{order._id.slice(-8)}</strong>
                <p className="order-date">{new Date(order.createdAt).toLocaleDateString()}</p>
              </div>
              <div className="order-status" style={{ color: getStatusColor(order.status) }}>
                {order.status.toUpperCase()}
              </div>
            </div>
            
            <div className="order-items">
              {order.orderItems.map((item, index) => (
                <div key={index} className="order-item">
                  <span>{item.name} x {item.quantity}</span>
                  <span>${(item.price * item.quantity).toFixed(2)}</span>
                </div>
              ))}
            </div>
            
            <div className="order-footer">
              <div className="order-total">
                <strong>Total: ${order.totalPrice.toFixed(2)}</strong>
              </div>
              <div className="order-actions">
                <button 
                  onClick={() => setSelectedOrder(selectedOrder === order._id ? null : order._id)}
                  className="btn-secondary"
                >
                  {selectedOrder === order._id ? 'Hide Details' : 'View Details'}
                </button>
              </div>
            </div>
            
            {selectedOrder === order._id && (
              <div className="order-details">
                <h4>Shipping Address</h4>
                <p>{order.shippingAddress.fullName}</p>
                <p>{order.shippingAddress.address}</p>
                <p>{order.shippingAddress.city}, {order.shippingAddress.postalCode}</p>
                <p>{order.shippingAddress.country}</p>
                <p>Phone: {order.shippingAddress.phone}</p>
                <h4>Payment Method</h4>
                <p>{order.paymentMethod}</p>
                <h4>Order Status</h4>
                <p>{order.status}</p>
                {order.isPaid && <p>Paid on: {new Date(order.paidAt).toLocaleDateString()}</p>}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default Orders;
