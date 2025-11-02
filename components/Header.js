import Image from "next/image";
import { useState } from "react";

export default function Header() {
  const [lang, setLang] = useState("ENG");

  return (
    <header className="header">
      {/* Top section: logo left, text center, icons right */}
      <div className="header-top">
        <div className="header-left">
          {/* ✅ Your uploaded logo */}
          <Image
            src="/logo.png"
            alt="Logo Icon"
            width={40}
            height={40}
            priority
          />
        </div>

        <div className="header-center">
          <h1 className="logo-text">LOGO</h1>
        </div>

        <div className="header-right">
          <span className="icon">🔍</span>
          <span className="icon">❤️</span>
          <span className="icon">🛍️</span>
          <span className="icon">👤</span>
          <select
            className="lang-select"
            value={lang}
            onChange={(e) => setLang(e.target.value)}
          >
            <option>ENG</option>
            <option>HIN</option>
          </select>
        </div>
      </div>

      {/* Bottom nav menu */}
      <nav className="nav-menu">
        <ul>
          <li>SHOP</li>
          <li>SKILLS</li>
          <li>STORIES</li>
          <li>ABOUT</li>
          <li>CONTACT US</li>
        </ul>
      </nav>

      {/* Inline CSS styling */}
      <style jsx>{`
        .header {
          display: flex;
          flex-direction: column;
          align-items: center;
          width: 100%;
          border-bottom: 2px solid #ddd;
          padding-top: 10px;
          padding-bottom: 5px;
          background-color: #fff;
        }

        .header-top {
          display: flex;
          justify-content: space-between;
          align-items: center;
          width: 90%;
          max-width: 1200px;
        }

        .header-left {
          display: flex;
          align-items: center;
        }

        .logo-text {
          font-size: 22px;
          font-weight: 700;
          letter-spacing: 2px;
        }

        .header-right {
          display: flex;
          align-items: center;
          gap: 15px;
        }

        .icon {
          font-size: 18px;
          cursor: pointer;
        }

        .lang-select {
          border: none;
          background: transparent;
          font-size: 14px;
          cursor: pointer;
          outline: none;
        }

        .nav-menu {
          margin-top: 10px;
        }

        .nav-menu ul {
          display: flex;
          justify-content: center;
          gap: 35px;
          list-style: none;
          padding: 0;
          margin: 0;
          font-weight: 600;
          font-size: 13px;
          letter-spacing: 0.5px;
        }

        .nav-menu li {
          cursor: pointer;
          transition: 0.2s;
        }

        .nav-menu li:hover {
          opacity: 0.7;
        }

        @media (max-width: 768px) {
          .nav-menu ul {
            gap: 15px;
            font-size: 12px;
          }
        }
      `}</style>
    </header>
  );
}
