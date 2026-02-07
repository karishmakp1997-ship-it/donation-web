import React, { useState } from "react";

export default function DonationModal({ onClose }) {
  const [amount, setAmount] = useState(500);
  const [method, setMethod] = useState('upi');

  const amounts = [500, 1500, 5000, 10000];
  const total = amount;

  const handlePayment = () => {
    setTimeout(() => {
      alert(`✅ Thank you! ₹${total} donated successfully! 🙏`);
      onClose();
    }, 1500);
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={e => e.stopPropagation()}>
        <div className="modal-header">
          <h2>Secure Donation</h2>
          <button className="modal-close" onClick={onClose}>×</button>
        </div>
        
        <div className="donation-amounts">
          {amounts.map((amt, i) => (
            <button 
              key={i}
              className={`amt-btn ${amount === amt ? 'active' : ''}`}
              onClick={() => setAmount(amt)}
            >
              ₹{amt}
            </button>
          ))}
        </div>

        <div className="custom-amount">
          <input 
            type="number" 
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            placeholder="Custom Amount"
          />
        </div>

        <div className="payment-methods">
          <h4>Payment Method</h4>
          <div className="method-grid">
            <label className={method === 'upi' ? 'active' : ''}>
              <input type="radio" name="method" value="upi" onChange={(e) => setMethod(e.target.value)} />
              <span>📱 UPI (GPay/PhonePe)</span>
            </label>
            <label className={method === 'card' ? 'active' : ''}>
              <input type="radio" name="method" value="card" onChange={(e) => setMethod(e.target.value)} />
              <span>💳 Card</span>
            </label>
            <label className={method === 'wallet' ? 'active' : ''}>
              <input type="radio" name="method" value="wallet" onChange={(e) => setMethod(e.target.value)} />
              <span>💰 Wallet</span>
            </label>
          </div>
        </div>

        <div className="total-donation">
          <h3>Total: ₹{total.toLocaleString()}</h3>
          <button className="btn-primary full-width" onClick={handlePayment}>
            Donate Now 🙏
          </button>
        </div>
      </div>
    </div>
  );
}
