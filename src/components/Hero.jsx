import './Hero.css';
import heroImg from '../assets/heroImg.jpg';
import img1 from '../assets/gallery1.jpg';
import img2 from '../assets/gallery2.jpg';
import img3 from '../assets/gallery3.jpg';
import img4 from '../assets/gallery4.jpg';

export default function HeroGallery() {
  return (
    <div className="main-wrapper">
      {/* HERO SECTION */}
      <section className="hero-section">
        <img src={heroImg} alt="Hero" className="hero-img" />
        <div className="hero-overlay">
          <div className="hero-main-text">
            Clothes that inspire<br />
            for men who aspire
          </div>
          <button className="hero-btn">BROWSE COLLECTIONS</button>
        </div>
      </section>
      
      <section className="gallery-section">
        <div className="custom-gallery-grid">
          <div className="gallery-cell tall">
            <img src={img1} alt="1" />
            <div className="gallery-label">
              <span>Summer classics</span>
              <br />as is as it is
            </div>
          </div>
          <div className="gallery-cell">
            <img src={img2} alt="2" />
            <div className="gallery-label red-label">Wrinkle-free shirts</div>
          </div>
          <div className="gallery-cell">
            <img src={img3} alt="3" />
            <div className="gallery-label red-label">Smart fits</div>
          </div>
          
        </div>
      </section>
    </div>
  );
}
