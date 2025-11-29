import "./Home.css";
import { useNavigate } from "react-router-dom";

export default function Home() {
  const navigate = useNavigate();

  function goToExplore() {
    navigate("/explore");
  }

  return (
    <>
      {/* HERO SECTION */}
      <div className="hero-section">
        <div className="overlay"></div>

        <div className="hero-content">
          <h1 className="hero-title">Spark Library</h1>
          <p className="hero-subtitle">
            Silence • Focus • Knowledge — Everything in one place.
          </p>

          <button className="hero-btn" onClick={goToExplore}>
            Explore Library
          </button>
        </div>
      </div>

      {/* WHY CHOOSE US */}
      <div className="home-container fade-in">
        <h2 className="section-title">Why Choose Spark Library?</h2>

        <div className="features-grid">
          <div className="feature-card zoom-in">
            <img
              src="https://images.unsplash.com/photo-1503676260728-1c00da094a0b"
              className="feature-img"
            />
            <h3>Quiet & Peaceful</h3>
            <p>Perfect environment for deep focus & studying.</p>
          </div>

          <div className="feature-card zoom-in">
            <img
              src="https://images.unsplash.com/photo-1519682337058-a94d519337bc"
              className="feature-img"
            />
            <h3>Huge Collection</h3>
            <p>10,000+ books across all categories.</p>
          </div>

          <div className="feature-card zoom-in">
            <img
              src="https://images.unsplash.com/photo-1524758631624-e2822e304c36"
              className="feature-img"
            />
            <h3>Premium Seating</h3>
            <p>Comfortable AC / non-AC seating with high-speed WiFi.</p>
          </div>

          <div className="feature-card zoom-in">
            <img
              src="https://images.unsplash.com/photo-1507842217343-583bb7270b66"
              className="feature-img"
            />
            <h3>Safe & Secure</h3>
            <p>24×7 CCTV monitoring and fully protected study area.</p>
          </div>
        </div>
      </div>

      {/* CTA SECTION */}
      <div className="cta-section">
        <h2>Join Spark Library Today</h2>
        <p>Start your journey towards success with a peaceful learning space.</p>
        <button className="cta-btn" onClick={goToExplore}>
          Get Started
        </button>
      </div>
    </>
  );
}
