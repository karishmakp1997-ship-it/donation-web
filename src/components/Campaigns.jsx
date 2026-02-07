export default function Campaigns() {
  const campaigns = [
    { 
      id: 1,
      title: "Build 100 Schools in Rural India", 
      raised: "₹2.5Cr", 
      goal: "₹5Cr", 
      days: 45,
      img: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=400"
    },
    { 
      id: 2,
      title: "Emergency Medical Aid for Flood Victims", 
      raised: "₹1.8Cr", 
      goal: "₹3Cr", 
      days: 23,
      img: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400"
    },
    { 
      id: 3,
      title: "Clean Water for 50 Villages", 
      raised: "₹90L", 
      goal: "₹2Cr", 
      days: 67,
      img: "https://images.unsplash.com/photo-1504377917266-99c57078ca2e?w=400"
    }
  ];

  return (
    <section id="campaigns" className="section">
      <div className="container">
        <h2 className="section-title">Active Campaigns</h2>
        <div className="campaigns-grid">
          {campaigns.map((campaign) => (
            <div key={campaign.id} className="campaign-card">
              <img src={campaign.img} alt={campaign.title} />
              <div className="campaign-info">
                <h3>{campaign.title}</h3>
                <div className="campaign-progress">
                  <div className="progress-bar">
                    <div className="progress-fill" style={{'--width': '50%'}}></div>
                  </div>
                  <div className="campaign-stats">
                    <span>₹{campaign.raised} raised</span>
                    <span>{campaign.days} days left</span>
                  </div>
                </div>
                <button className="btn-primary full-width">Donate Now</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
