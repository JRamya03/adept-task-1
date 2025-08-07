import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import './App.css';

import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Products from './components/Product';
import Testimonials from './components/Testimonial';
import Footer from './components/Footer';
import Profile from './components/Profile';
import Orders from './components/Orders';

function Home() {
  return (
    <>
      <Hero />
      {/* <Gallery /> */}
      <Products />
      <Testimonials />
      <Footer />
    </>
  );
}

function App() {
  return (
    <div className="main-bg">
      <Router>
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/orders" element={<Orders />} />
        </Routes>
      </Router>
    </div>
  );
}

export default App;