export default function Causes() {
  const causes = [
    { name: "Education", icon: "📚", amount: "₹12Cr", goal: "₹15Cr", color: "#f39c12" },
    { name: "Healthcare", icon: "🏥", amount: "₹18Cr", goal: "₹25Cr", color: "#e74c3c" },
    { name: "Orphanage", icon: "👨‍👩‍👧‍👦", amount: "₹8Cr", goal: "₹10Cr", color: "#3498db" },
    { name: "Environment", icon: "🌱", amount: "₹5Cr", goal: "₹12Cr", color: "#27ae60" }
  ];

  return (
    <section id="causes" className="section">
      <div className="container">
        <h2 className="section-title">Our Main Causes</h2>
        <div className="causes-grid">
          {causes.map((cause, i) => (
            <div key={i} className="cause-card" style={{'--accent': cause.color}}>
              <div className="cause-icon">{cause.icon}</div>
              <h3>{cause.name}</h3>
              <div className="progress-bar">
                <div className="progress-fill" style={{'--width': '75%'}}></div>
              </div>
              <div className="cause-amount">
                <span>₹{cause.amount}</span>
                <small>Goal: ₹{cause.goal}</small>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
