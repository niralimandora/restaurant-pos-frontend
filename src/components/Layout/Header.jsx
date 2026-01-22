import { useAuth } from "../../context/AuthContext";
import { FiLogOut } from "react-icons/fi";
import "./layout.css";

const Header = () => {
  const { user, logout } = useAuth();

  const handleLogout = () => {
    if (window.confirm("Are you sure you want to logout?")) {
      logout();
    }
  };

  return (
    <header className="header">
      <div className="header-content">
        <div className="header-left">
          <h2>Welcome back, <span className="user-name">{user?.UserName}</span></h2>
        </div>
        
        <div className="header-right">
          <div className="user-role">
            <span className={`role-badge role-${user?.UserRole}`}>
              {user?.UserRole?.toUpperCase()}
            </span>
          </div>
          

          <div className="user-menu">
            <div className="user-info">
            
              <div className="user-details">
                <p className="user-name-small">{user?.UserName}</p>
                <p className="user-role-small">{user?.UserRole}</p>
              </div>
            </div>
          </div>

          <button className="logout-btn" onClick={handleLogout} title="Logout">
            <FiLogOut size={20} />
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;
