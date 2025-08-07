import "./Profile.css";
import { useNavigate } from "react-router-dom";

export default function Profile() {
  const navigate = useNavigate();

  return (
    <div className="profile-container">
  
      <div className="profile-left-column">
        <div style={{ minWidth: "260px", marginBottom: "16px" }}>
          <div className="breadcrumb">
            <span className="breadcrumb-home" onClick={() => navigate("/")}>
              Home
            </span>
            <span className="breadcrumb-current"> / My Orders</span>
          </div>
        </div>

        <aside className="profile-sidebar">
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

          
          {/* <div className="mobile-header">
            <div className="mobile-header-left">
              <div className="mobile-section-text">
                <div className="mobile-section-title">My Profile</div>
                <div className="mobile-section-sub">Notifications, password</div>
              </div>
            </div>

            <div className="mobile-header-right">
              <span className="mobile-chevron">▾</span>
            </div>
          </div> */}

          {/* links (kept for tablet/desktop too) */}
          <div className="profile-links">
            <div className="active">
              My Profile <br />
              <small>Notifications, password</small>
            </div>
            <div onClick={() => navigate("/orders")}>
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

      <main className="profile-form-wrapper">
        <p className="profile-title">My Profile</p>
        <form className="profile-form">
          <div className="name-row">
            <input type="text" placeholder="First name" />
            <input type="text" placeholder="Last name" />
          </div>
          <input type="email" placeholder="Email" />
          <input type="text" placeholder="Phone number" />
          <input type="password" placeholder="Password" />
          <input type="password" placeholder="Confirm Password" />
          <button type="submit" className="profile-btn">
            SAVE CHANGES
          </button>
        </form>
      </main>
    </div>
  );
}
