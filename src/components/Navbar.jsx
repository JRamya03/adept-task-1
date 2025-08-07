// Navbar.jsx
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './Navbar.css';
import forMeImg from '../assets/user1.jpg';
import jeansImg from '../assets/user1.jpg';
import tshirtImg from '../assets/user1.jpg';
import shirtsImg from '../assets/user1.jpg';
import trousersImg from '../assets/user1.jpg';

export default function Navbar() {
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);

  const categories = [
    { name: 'For Me', img: forMeImg },
    { name: 'Jeans', img: jeansImg },
    { name: 'T-Shirts', img: tshirtImg },
    { name: 'Shirts', img: shirtsImg },
    { name: 'Trousers', img: trousersImg },
  ];

  return (
    <>
      <nav className="navbar">
        <div className="navbar-left">
          <span className="logo-box">MADE UP</span>
        </div>

        <ul className="nav-menu">
          <li className="nav-active">For Me</li>
          <li>Jeans</li>
          <li>Shirts</li>
          <li>TShirts</li>
          <li>Trousers</li>
          <li>Joggers</li>
          <li>Shorts</li>
        </ul>

        <div className="navbar-icons">
          {/* Search Icon */}
          <span className="icon">
            <svg width="20" height="20" fill="none" stroke="black" strokeWidth="2" viewBox="0 0 24 24">
              <circle cx="11" cy="11" r="7" />
              <line x1="16.65" y1="16.65" x2="21" y2="21" />
            </svg>
          </span>

          {/* Cart Icon */}
          <span className="icon">
            <svg width="20" height="20" fill="none" stroke="black" strokeWidth="2" viewBox="0 0 24 24">
              <circle cx="9" cy="21" r="1" />
              <circle cx="20" cy="21" r="1" />
              <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
            </svg>
          </span>

          {/* Profile Image - Desktop Only */}
       <span className="icon"  onClick={() => navigate('/profile')}>
  <svg width="20" height="20" fill="none" stroke="black" strokeWidth="2" viewBox="0 0 24 24">
    <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4z" />
    <path d="M4 20v-1c0-2.8 5.3-4 8-4s8 1.2 8 4v1" />
  </svg>
</span>



          {/* Hamburger Menu - Mobile Only */}
          <span className="icon hamburger" onClick={() => setMenuOpen(true)}>
            <svg width="20" height="20" fill="none" stroke="black" strokeWidth="2" viewBox="0 0 24 24">
              <line x1="3" y1="6" x2="21" y2="6" />
              <line x1="3" y1="12" x2="21" y2="12" />
              <line x1="3" y1="18" x2="21" y2="18" />
            </svg>
          </span>
        </div>
      </nav>

      {/* Mobile Categories Bar */}
      <div className="mobile-category-bar">
        {categories.map((cat, index) => (
          <div className="category-item" key={index}>
            <img src={cat.img} alt={cat.name} />
            <p>{cat.name}</p>
          </div>
        ))}
      </div>

      {/* Slide-in Mobile Menu */}
      {menuOpen && (
        <div className="mobile-menu">
          <div className="close-btn" onClick={() => setMenuOpen(false)}>&times;</div>
          <div className="mobile-section">
            <h4 className="menu-section">MY PROFILE</h4>
            <p onClick={() => { setMenuOpen(false); navigate('/profile'); }}>MY PROFILE</p>
            <p>MY WISHLIST</p>
            <p onClick={() => { setMenuOpen(false); navigate('/orders'); }}>MY ORDERS</p>
            <p>MY ADDRESSES</p>
            <hr />
            <h4 className="menu-section">THE BRAND</h4>
            <p>THE MADE UP STORY</p>
            <p>FRANCHISE AND SUPPLIES</p>
            <p>STORE LOCATOR</p>
          </div>
        </div>
      )}
    </>
  );
}
