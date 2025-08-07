import "./Footer.css";

export default function Footer() {
  return (
    <footer className="footer">
      {/* Subscribe Section */}
      <div className="subscribe-container">
        <h2 className="subscribe-heading">GET COUPONS & STYLE GUIDES</h2>
        <p className="subscribe-subheading">Subscribe to our Newsletter</p>
        <div className="subscribe-form">
          <input
            type="email"
            placeholder="E-mail ID"
            className="subscribe-input"
          />
          <button className="subscribe-button" style={{ marginLeft: "10px" }}>
            SUBSCRIBE
          </button>
        </div>
      </div>

      {/* Footer Main */}
      <div className="footer-inner">
        {/* Left Section */}
        <div className="footer-section">
          <ul>
            <li style={{ paddingBottom: "20px" }}>About Us</li>
            <li style={{ paddingBottom: "20px" }}>Delivery Information</li>
            <li style={{ paddingBottom: "20px" }}>Returns & Exchange</li>
            <li style={{ paddingBottom: "20px" }}>Technical & Privacy</li>
            <li style={{ paddingBottom: "20px" }}>Order Status</li>
          </ul>
        </div>

        {/* Center Section */}
        <div className="footer-section center">
          <div className="footer-logo">MADE UP</div>
          <div className="footer-social-title">Stay in touch with us</div>
          <div className="footer-social-icons">
            <a href="#">
              <i className="fa fa-facebook-official"></i>
            </a>
            <a href="#">
              <i className="fa fa-instagram"></i>
            </a>
            <a href="#">
              <i className="fa fa-youtube-play"></i>
            </a>
          </div>
        </div>

        {/* Right Section */}
        <div className="footer-section right">
          <div className="footer-office-title">Our Corporate Office</div>
          <div className="footer-office-address">
            No: 7,A2B road, Adayar Rajpuram,
            <br />
            T-Nagar, Chennai - 642002.
          </div>
          <div
            className="footer-office-contact"
            style={{ paddingBottom: "20px" }}
          >
            <div style={{ paddingBottom: "20px" }}>
              <i className="fa fa-envelope" style={{ color: "white" }}></i>{" "}
              sales@madeup.com
            </div>
            <div style={{ paddingBottom: "20px" }}>
              <i className="fa fa-phone" style={{ color: "white" }}></i> 044
9999 9999
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
