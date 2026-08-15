import {
  Menu,
  Search,
  Bell,
  ChevronDown,
} from "lucide-react";

function Navbar() {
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


        /* ================= LEFT ================= */

        .admin-nav-left {
          display: flex;
          align-items: center;

          gap: 16px;

          min-width: 0;
        }


        /* ================= MENU BUTTON ================= */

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

          transition:
            background 0.2s ease,
            color 0.2s ease,
            border 0.2s ease;
        }

        .admin-menu-btn:hover {
          background: #f5f3ff;
          border-color: #ddd7ff;
          color: #6546df;
        }


        /* ================= PAGE TITLE ================= */

        .admin-page-title {
          margin: 0;

          color: #181a22;

          font-size: 20px;
          font-weight: 700;

          line-height: 1;

          white-space: nowrap;
        }


        /* ================= RIGHT ================= */

        .admin-nav-right {
          display: flex;
          align-items: center;

          gap: 10px;
        }


        /* ================= ICON BUTTON ================= */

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

          transition:
            background 0.2s ease,
            color 0.2s ease,
            border 0.2s ease;
        }

        .admin-icon-btn:hover {
          background: #f6f4ff;
          border-color: #ddd7ff;
          color: #6546df;
        }


        /* ================= NOTIFICATION ================= */

        .admin-notification-dot {
          position: absolute;

          top: 7px;
          right: 7px;

          min-width: 16px;
          height: 16px;

          padding: 0 4px;

          display: flex;
          align-items: center;
          justify-content: center;

          border-radius: 20px;

          background: #6546df;

          color: #ffffff;

          border: 2px solid #ffffff;

          font-size: 8px;
          font-weight: 700;

          line-height: 1;
        }


        /* ================= USER BOX ================= */

        .admin-user-box {
          display: flex;
          align-items: center;

          gap: 10px;

          margin-left: 8px;

          padding: 5px 7px 5px 10px;

          border: 1px solid transparent;
          border-radius: 12px;

          cursor: pointer;

          transition:
            background 0.2s ease,
            border 0.2s ease;
        }

        .admin-user-box:hover {
          background: #f8f7fc;
          border-color: #eeeeF3;
        }


        /* ================= USER TEXT ================= */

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


        /* ================= AVATAR ================= */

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

          box-shadow:
            inset 0 0 0 1px rgba(101, 70, 223, 0.08);
        }

        .admin-user-chevron {
          color: #9297a3;
        }


        /* ================= RESPONSIVE ================= */

        @media (max-width: 900px) {

          .admin-navbar {
            padding: 0 22px;
          }

        }


        @media (max-width: 640px) {

          .admin-navbar {
            height: 64px;

            padding: 0 15px;
          }

          .admin-page-title {
            font-size: 17px;
          }

          .admin-user-text {
            display: none;
          }

          .admin-user-box {
            margin-left: 2px;

            padding: 3px;
          }

          .admin-nav-right {
            gap: 6px;
          }

        }

      `}</style>


      {/* ================= NAVBAR ================= */}

      <header className="admin-navbar">

        {/* ================= LEFT ================= */}

        <div className="admin-nav-left">

          <button
            type="button"
            className="admin-menu-btn"
            aria-label="Toggle sidebar"
          >
            <Menu
              size={21}
              strokeWidth={1.9}
            />
          </button>

          <h3 className="admin-page-title">
            Dashboard
          </h3>

        </div>


        {/* ================= RIGHT ================= */}

        <div className="admin-nav-right">

          {/* Search */}

          <button
            type="button"
            className="admin-icon-btn"
            aria-label="Search"
          >
            <Search
              size={19}
              strokeWidth={1.9}
            />
          </button>


          {/* Notifications */}

          <button
            type="button"
            className="admin-icon-btn"
            aria-label="Notifications"
          >

            <Bell
              size={19}
              strokeWidth={1.9}
            />

            <span className="admin-notification-dot">
              3
            </span>

          </button>


          {/* User */}

          <div className="admin-user-box">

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

            <ChevronDown
              size={15}
              strokeWidth={1.8}
              className="admin-user-chevron"
            />

          </div>

        </div>

      </header>
    </>
  );
}

export default Navbar;