import "./Order.css";
import { useNavigate } from "react-router-dom";
import tshirt from "../assets/order.jpg";

const orders = [
  { date: "Sat, Aug 30", status: "Pending" },
  { date: "Sun, Aug 31", status: "Pending" },
  { date: "Sun, Aug 16", status: "Delivered" },
  { date: "Sat, Aug 15", status: "Delivered" },
];

export default function Orders() {
  const navigate = useNavigate();

  return (
    <div className="profile-container">
      <div>
        <div style={{ minWidth: "260px", marginBottom: "40px" }}>
          <div className="breadcrumb">
            <span className="breadcrumb-home" onClick={() => navigate("/")}>
              Home
            </span>
            <span className="breadcrumb-current"> / My Orders</span>
          </div>
        </div>

        {/* <div className="breadcrumb" onClick={() => navigate('/')}>Home / My Orders</div> */}
        <aside className="profile-sidebar" style={{ textAlign: "left" }}>
          <div className="profile-info">
            <img
              src="https://i.pravatar.cc/100?img=1"
              alt="user"
              className="profile-info-avatar"
            />
            <div className="profile-info-details">
              <h3 className="profile-info-name">Grishk</h3>
              <p className="profile-info-email">griiskaim@gmail.com</p>
            </div>
          </div>

          <div className="profile-links">
            <div onClick={() => navigate("/profile")}>
              My Profile <br />
              <small>Notifications, password</small>
            </div>
            <div className="active">
              My orders <br />
              <small>Already have 12 orders</small>
            </div>
            <div>
              Shipping addresses <br />
              <small>3 addresses</small>
            </div>
          </div>
        </aside>
      </div>

      <main
        className="profile-form-wrapper"
        style={{
          width: "780px", 
          // margin: "0 auto",
          border: "1px solid #333",
          padding: "40px",
          background: "#fff",
        }}
      >
        <h2
          style={{
            textAlign: "left",
            fontSize: "30px",
            marginBottom: "28px",
            fontWeight: 500,
            color: "gray",
          }}
        >
          My Orders
        </h2>
        {orders.map((order, idx) => (
          <div className="order-card" key={idx}>
            <div className="order-left">
              <img src={tshirt} alt="shirt" className="order-image" />
              <div className="order-details" style={{ textAlign: "left" }}>
                <p className="order-id">Order #12345678</p>
                <p className="order-name">
                  Madeup White Cotton Blend Checkered Slim Fit Shirt
                </p>
                <p className="order-date">Express Delivery by {order.date}</p>
              </div>
            </div>
            <div className="order-right">
              <p className="payment-mode">Credit Card Payment</p>
              <p className="price">Rs 1,899</p>

              <div className="status-dropdown-container">
                <div className="dropdown-arrow">
                  <svg width="55" height="55" viewBox="0 0 20 45" fill="none">
                    <path
                      d="M6 8l4 4 4-4"
                      stroke="#999"
                      strokeWidth="2"
                      fill="none"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      transform="translate(0,30)" 
                    />
                  </svg>
                </div>
                <button className={`status-btn ${order.status.toLowerCase()}`}>
                  {order.status}
                </button>
              </div>
            </div>
          </div>
        ))}
      </main>
    </div>
  );
}
