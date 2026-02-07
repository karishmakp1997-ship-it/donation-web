export default function Hero() {
  return (
    <section className="hero">
      <div className="hero-bg">
        <img 
          src="https://d1csarkz8obe9u.cloudfront.net/posterpreviews/charity-template-banner-design-326a2d18518aadf7713faf82710e7d03_screen.jpg?ts=1662626212" 
          alt="Charity Banner"
          className="hero-image"
          loading="lazy"
        />
      </div>
      <div className="hero-overlay"></div>
      <div className="hero-content">
        <h1>Join Our Mission</h1>
        <p>Transforming lives through generous donations across India</p>
        <button className="cta-btn donate-btn">Donate Now</button>
      </div>
    </section>
  );
}
