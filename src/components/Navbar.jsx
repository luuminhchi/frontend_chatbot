import { Menu, Search, Bell } from 'lucide-react';
import './Navbar.css';

export default function Navbar() {
  return (
    <header className="navbar">
      <div className="container navbar-content">
        <div className="navbar-left">
          <button className="icon-btn mobile-menu">
            <Menu size={24} />
          </button>
          <div className="logo">
            <h1>Pháp luật giao thông Việt Nam</h1>
          </div>
          <nav className="nav-links">
            <a href="#" className="active">Trang chủ</a>
            <a href="#">Tra cứu</a>
          </nav>
        </div>
        
        <div className="navbar-right">
          <button className="icon-btn">
            <Search size={20} />
          </button>
          <div className="user-avatar">
            <img src="" alt="User" />
          </div>
            <p>Lưu Minh Chí</p>
        </div>
      </div>
    </header>
  );
}
