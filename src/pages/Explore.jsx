import "./Explore.css";
import { FaBook, FaChair, FaClock, FaImages, FaWifi, FaBolt, FaSnowflake, FaVideo } from "react-icons/fa";

export default function Explore() {
  return (
    <div className="explore-container">

      {/* HERO SECTION */}
      <section className="hero">
        <h1 className="hero-title">Explore Spark Library</h1>
        <p className="hero-subtitle">A modern space built for students, learners & achievers.</p>
      </section>

      {/* BOOK COLLECTION */}
      <section className="section fade-in">
        <h2 className="section-heading"><FaBook /> Book Collection</h2>
        <p className="section-text">
          Discover 10,000+ books across Competitive Exams, Programming, Web Development,
          Novels, Business, and many more categories.
        </p>

        <div className="image-grid">
          <img src="https://images.unsplash.com/photo-1524995997946-a1c2e315a42f" />
          <img src="https://images.unsplash.com/photo-1512820790803-83ca734da794" />
          <img src="https://images.unsplash.com/photo-1528207776546-365bb710ee93" />
        </div>
      </section>

      {/* FACILITIES */}
      <section className="section fade-in">
        <h2 className="section-heading"><FaChair /> Seating & Facilities</h2>

        <div className="facility-grid">
          <div className="facility-card"><FaSnowflake /> AC & Non-AC Seating</div>
          <div className="facility-card"><FaWifi /> High-Speed WiFi</div>
          <div className="facility-card"><FaBolt /> Power Backup</div>
          <div className="facility-card"><FaChair /> Individual Reading Cabins</div>
          <div className="facility-card"><FaVideo /> 24×7 CCTV Security</div>
        </div>
      </section>

      {/* TIMINGS */}
      <section className="section fade-in">
        <h2 className="section-heading"><FaClock /> Library Timings</h2>
        <p className="timing-box">
          Open All 7 Days <br />
          <strong>6:00 AM – 11:00 PM</strong>
        </p>
      </section>

      {/* GALLERY */}
      <section className="section fade-in">
        <h2 className="section-heading"><FaImages /> Gallery</h2>
        <div className="gallery-grid">
          <img src="https://images.unsplash.com/photo-1529156069898-49953e39b3ac" />
          <img src="https://images.unsplash.com/photo-1544377193-33dcf4d68fb5" />
          <img src="https://images.unsplash.com/photo-1516979187457-637abb4f9353" />
          <img src="https://images.unsplash.com/photo-1532012197267-da84d127e765" />
        </div>
      </section>

    </div>
  );
}
