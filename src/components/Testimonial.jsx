import './Testimonial.css';
import userImg from '../assets/user1.jpg'; // replace with your image path

const reviews = [
  {
    img: userImg,
    name: "Vikas",
    text: `Love the cloth material! So breezy and comfortable. Really durable as well. I must say the jeans I bought was worth the price.`,
  },
  {
    img: userImg,
    name: "Vikas",
    text: `Love the cloth material! So breezy and comfortable. Really durable as well. I must say the jeans I bought was worth the price.`,
  },
  {
    img: userImg,
    name: "Vikas",
    text: `Love the cloth material! So breezy and comfortable. Really durable as well. I must say the jeans I bought was worth the price.`,
  }
];

export default function Testimonials() {
  return (
    <section className="testimonials-section">
      <h2 className="testimonials-title">TESTIMONIALS</h2>
      <div className="testimonials-row">
        {reviews.map((r, i) => (
          <div className="testimonial-card" key={i}>
            <img src={r.img} alt={r.name} className="testimonial-img" />
            <div className="testimonial-header">
              <span className="testimonial-name">{r.name}</span>
              <span className="testimonial-stars">
                {'★'.repeat(5)}
              </span>
            </div>
            <p className="testimonial-text">
              <em>Love the cloth material!</em> So breezy and comfortable. Really durable as well. I must say the <em>jeans I bought was worth the price.</em>
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
