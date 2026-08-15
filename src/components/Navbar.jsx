import {
  Menu,
  Search,
  Bell,
  ChevronDown,
  X,
} from "lucide-react";

import { useLocation } from "react-router-dom";
import { useState } from "react";

function Navbar({ onMenuClick }) {
  const location = useLocation();

  const [showNotifications, setShowNotifications] = useState(false);
  const [showUserMenu, setShowUserMenu] = useState(false);

  const pageTitles = {
    "/": "Dashboard",
    "/applications": "Membership Applications",
    "/members": "Members",
    "/donations": "Donations",
    "/gallery": "Gallery Management",
    "/events": "Events",
    "/enquiries": "Enquiries",
    "/reports": "Reports",
    "/admin-users": "Admin Users",
    "/settings": "Settings",
  };

  const pageTitle =
    pageTitles[location.pathname] || "Admin Portal";

  return (
    <>
      <style>{`

        /* ================= NAVBAR ================= */

        .admin-navbar {
          position: sticky;
          top: 0;
          z-index: 900;

          height: 72px;
          width: 100%;

          display: flex;
          align-items: center;
          justify-content: space-between;

          padding: 0 30px;

          background: rgba(255, 255, 255, 0.96);

          border-bottom: 1px solid #e8e9ee;

          backdrop-filter: blur(12px);

          box-sizing: border-box;
        }

        .admin-nav-left {
          display: flex;
          align-items: center;
          gap: 16px;
          min-width: 0;
        }

        .admin-menu-btn {
          width: 38px;
          height: 38px;

          display: flex;
          align-items: center;
          justify-content: center;

          border: 1px solid #e6e7ec;
          border-radius: 9px;

          background: #ffffff;
          color: #555b68;

          cursor: pointer;

          transition: 0.2s ease;
        }

        .admin-menu-btn:hover {
          background: #f5f3ff;
          border-color: #ddd7ff;
          color: #6546df;
        }

        .admin-page-title {
          margin: 0;

          color: #181a22;

          font-size: 20px;
          font-weight: 700;

          line-height: 1;

          white-space: nowrap;
        }

        .admin-nav-right {
          display: flex;
          align-items: center;
          gap: 10px;
        }

        .admin-icon-wrapper {
          position: relative;
        }

        .admin-icon-btn {
          position: relative;

          width: 40px;
          height: 40px;

          display: flex;
          align-items: center;
          justify-content: center;

          border: 1px solid #e8e9ee;
          border-radius: 10px;

          background: #ffffff;
          color: #666d7a;

          cursor: pointer;

          transition: 0.2s ease;
        }

        .admin-icon-btn:hover {
          background: #f6f4ff;
          border-color: #ddd7ff;
          color: #6546df;
        }

        .admin-notification-dot {
          position: absolute;

          top: 5px;
          right: 5px;

          min-width: 16px;
          height: 16px;

          padding: 0 4px;

          display: flex;
          align-items: center;
          justify-content: center;

          border-radius: 20px;

          background: #6546df;
          color: white;

          border: 2px solid white;

          font-size: 8px;
          font-weight: 700;
        }

        /* ================= POPUP ================= */

        .admin-popup {
          position: absolute;

          top: 50px;
          right: 0;

          width: 250px;

          padding: 14px;

          background: white;

          border: 1px solid #e8e9ee;
          border-radius: 12px;

          box-shadow: 0 15px 40px rgba(0, 0, 0, 0.10);

          z-index: 2000;
        }

        .admin-popup-title {
          margin: 0 0 10px;

          font-size: 13px;
          font-weight: 700;

          color: #242631;
        }

        .admin-popup-item {
          padding: 10px;

          border-radius: 8px;

          background: #f8f7fc;

          color: #6b7280;

          font-size: 12px;
        }

        /* ================= USER ================= */

        .admin-user-wrapper {
          position: relative;
        }

        .admin-user-box {
          display: flex;
          align-items: center;

          gap: 10px;

          margin-left: 8px;

          padding: 5px 7px 5px 10px;

          border: 1px solid transparent;
          border-radius: 12px;

          cursor: pointer;

          transition: 0.2s ease;
        }

        .admin-user-box:hover {
          background: #f8f7fc;
          border-color: #eeeeF3;
        }

        .admin-user-text {
          display: flex;
          flex-direction: column;

          align-items: flex-end;

          line-height: 1.2;
        }

        .admin-user-text span {
          color: #9a9faa;

          font-size: 10px;
          font-weight: 500;
        }

        .admin-user-text strong {
          margin-top: 2px;

          color: #2b2d35;

          font-size: 12px;
          font-weight: 650;
        }

        .admin-user-avatar {
          width: 38px;
          height: 38px;

          display: flex;
          align-items: center;
          justify-content: center;

          border-radius: 50%;

          background: linear-gradient(
            135deg,
            #eeeaff,
            #e3ddff
          );

          color: #6546df;

          font-size: 13px;
          font-weight: 700;
        }

        .admin-user-chevron {
          color: #9297a3;
        }

        /* ================= USER MENU ================= */

        .admin-user-menu {
          position: absolute;

          top: 52px;
          right: 0;

          width: 180px;

          padding: 8px;

          background: white;

          border: 1px solid #e8e9ee;
          border-radius: 12px;

          box-shadow: 0 15px 40px rgba(0, 0, 0, 0.10);

          z-index: 2000;
        }

        .admin-user-menu-item {
          width: 100%;

          padding: 10px;

          border: 0;
          border-radius: 8px;

          background: transparent;

          text-align: left;

          color: #555b68;

          font-size: 12px;

          cursor: pointer;
        }

        .admin-user-menu-item:hover {
          background: #f6f4ff;
          color: #6546df;
        }

        /* ================= MOBILE ================= */

        @media (max-width: 768px) {

          .admin-navbar {
            height: 64px;
            padding: 0 14px;
          }

          .admin-page-title {
            font-size: 17px;
          }

          .admin-nav-right {
            gap: 6px;
          }

          .admin-user-text {
            display: none;
          }

          .admin-user-box {
            margin-left: 2px;
            padding: 3px;
          }

          .admin-user-avatar {
            width: 36px;
            height: 36px;
          }

        }

        @media (max-width: 480px) {

          .admin-navbar {
            padding: 0 10px;
          }

          .admin-page-title {
            font-size: 15px;
          }

          .admin-icon-btn {
            width: 36px;
            height: 36px;
          }

        }

      `}</style>

      <header className="admin-navbar">

        {/* LEFT */}

        <div className="admin-nav-left">

          <button
            type="button"
            className="admin-menu-btn"
            aria-label="Open sidebar"
            onClick={onMenuClick}
          >
            <Menu
              size={21}
              strokeWidth={1.9}
            />
          </button>

          <h3 className="admin-page-title">
            {pageTitle}
          </h3>

        </div>

        {/* RIGHT */}

        <div className="admin-nav-right">

          {/* SEARCH */}

          <button
            type="button"
            className="admin-icon-btn"
            aria-label="Search"
            onClick={() => {
              alert("Search feature will be connected soon.");
            }}
          >
            <Search
              size={19}
              strokeWidth={1.9}
            />
          </button>

          {/* NOTIFICATIONS */}

          <div className="admin-icon-wrapper">

            <button
              type="button"
              className="admin-icon-btn"
              aria-label="Notifications"
              onClick={() =>
                setShowNotifications(
                  !showNotifications
                )
              }
            >
              <Bell
                size={19}
                strokeWidth={1.9}
              />

              <span className="admin-notification-dot">
                3
              </span>
            </button>

            {showNotifications && (
              <div className="admin-popup">

                <h4 className="admin-popup-title">
                  Notifications
                </h4>

                <div className="admin-popup-item">
                  You have 3 new notifications.
                </div>

              </div>
            )}

          </div>

          {/* USER */}

          <div className="admin-user-wrapper">

            <div
              className="admin-user-box"
              onClick={() =>
                setShowUserMenu(!showUserMenu)
              }
            >

              <div className="admin-user-text">

                <span>
                  Welcome,
                </span>

                <strong>
                  Admin
                </strong>

              </div>

              <div className="admin-user-avatar">
                A
              </div>

              {showUserMenu ? (
                <X
                  size={15}
                  strokeWidth={1.8}
                  className="admin-user-chevron"
                />
              ) : (
                <ChevronDown
                  size={15}
                  strokeWidth={1.8}
                  className="admin-user-chevron"
                />
              )}

            </div>

            {showUserMenu && (
              <div className="admin-user-menu">

                <button className="admin-user-menu-item">
                  Profile
                </button>

                <button className="admin-user-menu-item">
                  Account Settings
                </button>

                <button className="admin-user-menu-item">
                  Logout
                </button>

              </div>
            )}

          </div>

        </div>

      </header>
    </>
  );
}

export default Navbar;