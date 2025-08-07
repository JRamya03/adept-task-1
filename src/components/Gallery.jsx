// import './Gallery.css';
import g1 from '../assets/gallery1.jpg';
import g2 from '../assets/gallery1.jpg';
import g3 from '../assets/gallery1.jpg';
import g4 from '../assets/gallery1.jpg';

// import g2 from '../assets/gallery2.jpg';
// import g3 from '../assets/gallery3.jpg';
// import g4 from '../assets/gallery4.jpg';

export default function Gallery() {
  return (
    <section className="gallery-section">
      <h2>Gallery</h2>
      <div className="gallery-grid">
        <img src={g1} alt="Gallery 1" />
        <img src={g2} alt="Gallery 2" />
        <img src={g3} alt="Gallery 3" />
        <img src={g4} alt="Gallery 4" />
      </div>
    </section>
  );
}
