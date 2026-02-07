import React, { useState } from "react";
import DonationModal from "./DonationModal";

export default function Donation() {
  const [showModal, setShowModal] = useState(false);

  return (
    <>
      <section id="donate" className="section donation-section">
        <div className="container">
          <h2 className="section-title">Make a Difference Today</h2>
          <div className="donation-tiers">
            <div className="tier-card" onClick={() => setShowModal(true)}>
              <h3>₹500</h3>
              <p>Feed a child</p>
            </div>
            <div className="tier-card featured" onClick={() => setShowModal(true)}>
              <h3>₹1500</h3>
              <p>Education for 1 month</p>
              <span className="popular">Most Popular</span>
            </div>
            <div className="tier-card" onClick={() => setShowModal(true)}>
              <h3>₹5000</h3>
              <p>Medical aid package</p>
            </div>
          </div>
          <div className="donation-methods">
            <span>💳 UPI | 🏦 Bank | 💰 Wallet | 📱 Razorpay</span>
          </div>
        </div>
      </section>

      {showModal && <DonationModal onClose={() => setShowModal(false)} />}
    </>
  );
}
