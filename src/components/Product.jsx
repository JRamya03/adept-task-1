import './Product.css';
import img1 from '../assets/denim.jpg';
import img2 from '../assets/tshirt.jpg';
import img3 from '../assets/denim.jpg';
import img4 from '../assets/tshirt.jpg';
import img5 from '../assets/denim.jpg'; // repeat or use another

const products = [
  { img: img1, title: 'Printed Polo T-Shirt', price: '1,499.00' },
  { img: img2, title: 'Printed Polo T-Shirt', price: '1,499.00' },
  { img: img3, title: 'Printed Polo T-Shirt', price: '1,499.00' },
  { img: img4, title: 'Printed Polo T-Shirt', price: '1,499.00' },
  { img: img5, title: 'Printed Polo T-Shirt', price: '1,499.00' }
];

export default function Products() {
  return (
    <section className="products-section">
      <div className="products-title-row">
        <hr className="products-hr" />
        <span className="products-title">LATEST COLLECTIONS</span>
      </div>
      <div className="products-row">
        {products.map((p, idx) => (
          <div className="product-card" key={idx}>
            <img src={p.img} alt="product" />
            <div className="product-title">{p.title}</div>
            <div className="product-price">₹{p.price}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
