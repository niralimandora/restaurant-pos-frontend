import { Link, useLocation } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import "./layout.css";

const Sidebar = () => {
  const { user } = useAuth();
  const location = useLocation();

  const isActive = (path) => location.pathname === path;

  return (
    <aside className="sidebar">
      <div className="sidebar-header">
        <h3>My Kitchen</h3>
      </div>

      <nav className="sidebar-nav">
        <ul className="menu-list">
          <li><Link to="/dashboard" className={isActive("/dashboard") ? "active" : ""}>Dashboard</Link></li>
          
          {(user?.UserRole === "manager" || user?.UserRole === "admin") && (
            <>
              <li><Link to="/restaurants" className={isActive("/restaurants") ? "active" : ""}>Restaurants</Link></li>
              <li><Link to="/users" className={isActive("/users") ? "active" : ""}>Users</Link></li>
              <li><Link to="/tables" className={isActive("/tables") ? "active" : ""}>Tables</Link></li>
              <li><Link to="/menu-categories" className={isActive("/menu-categories") ? "active" : ""}>Menu Categories</Link></li>
              <li><Link to="/menu-items" className={isActive("/menu-items") ? "active" : ""}>Menu Items</Link></li>
            </>
          )}

          <li><Link to="/orders" className={isActive("/orders") ? "active" : ""}>Orders</Link></li>
          <li><Link to="/order-items" className={isActive("/order-items") ? "active" : ""}>Order Items</Link></li>
          
          {(user?.UserRole === "chef" || user?.UserRole === "kitchen") && (
            <li><Link to="/kitchen-orders" className={isActive("/kitchen-orders") ? "active" : ""}>Kitchen Orders</Link></li>
          )}
        </ul>
      </nav>

      <div className="sidebar-footer">
        <Link to="/logout" className="logout-link">Logout</Link>
      </div>
    </aside>
  );
};

export default Sidebar;
