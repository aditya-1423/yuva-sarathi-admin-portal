import {
  LayoutDashboard,
  Users,
  UserPlus,
  IndianRupee,
  Image,
  Settings,
  ShieldCheck,
  CalendarDays,
  MessageSquare,
  FileText,
  ChevronRight,
  LogOut,
  X,
} from "lucide-react";

import { NavLink } from "react-router-dom";

/* =====================================================
   MENU DATA
===================================================== */

const mainMenu = [
  {
    name: "Dashboard",
    icon: LayoutDashboard,
    path: "/",
  },
  {
    name: "Membership Applications",
    icon: UserPlus,
    path: "/applications",
  },
  {
    name: "Members",
    icon: Users,
    path: "/members",
  },
  {
    name: "Donations",
    icon: IndianRupee,
    path: "/donations",
  },
];

const managementMenu = [
  {
    name: "Gallery Management",
    icon: Image,
    path: "/gallery",
  },
  {
    name: "Events",
    icon: CalendarDays,
    path: "/events",
  },
  {
    name: "Enquiries",
    icon: MessageSquare,
    path: "/enquiries",
  },
];

const systemMenu = [
  {
    name: "Reports",
    icon: FileText,
    path: "/reports",
  },
  {
    name: "Admin Users",
    icon: ShieldCheck,
    path: "/admin-users",
  },
  {
    name: "Settings",
    icon: Settings,
    path: "/settings",
  },
];

/* =====================================================
   SIDEBAR ITEM
===================================================== */

function SidebarItem({ item, onClose }) {
  const Icon = item.icon;

  return (
    <NavLink
      to={item.path}
      end={item.path === "/"}
      onClick={onClose}
      className={({ isActive }) =>
        `admin-nav-item ${
          isActive ? "admin-nav-active" : ""
        }`
      }
    >
      <span className="admin-nav-icon">
        <Icon
          size={18}
          strokeWidth={1.8}
        />
      </span>

      <span className="admin-nav-label">
        {item.name}
      </span>

      <ChevronRight
        size={15}
        strokeWidth={1.8}
        className="admin-nav-arrow"
      />
    </NavLink>
  );
}

/* =====================================================
   SIDEBAR
===================================================== */

function Sidebar({ isOpen, onClose }) {
  return (
    <>
      <style>{`

        /* =================================================
           SIDEBAR
        ================================================= */

        .admin-sidebar {
          position: fixed;

          left: 0;
          top: 0;

          width: 272px;
          height: 100vh;

          display: flex;
          flex-direction: column;

          background: #ffffff;

          border-right: 1px solid #e8e9ee;

          box-sizing: border-box;

          font-family:
            Inter,
            -apple-system,
            BlinkMacSystemFont,
            "Segoe UI",
            sans-serif;

          overflow: hidden;

          z-index: 1100;

          transition: left 0.3s ease;
        }


        /* =================================================
           LOGO
        ================================================= */

        .admin-logo-box {
          flex-shrink: 0;

          display: flex;
          align-items: center;

          gap: 12px;

          margin: 16px 16px 0;

          padding: 0 8px 20px;

          border-bottom: 1px solid #eeeeF2;
        }


        .admin-logo-circle {
          width: 48px;
          height: 48px;

          flex-shrink: 0;

          display: flex;
          align-items: center;
          justify-content: center;

          border-radius: 12px;

          background: linear-gradient(
            135deg,
            #6f4ce6,
            #5a3dd1
          );

          color: #ffffff;

          font-size: 17px;
          font-weight: 700;

          box-shadow:
            0 6px 15px
            rgba(101, 70, 223, 0.20);
        }


        .admin-logo-text {
          min-width: 0;
        }


        .admin-logo-text h2 {
          margin: 0;

          color: #171923;

          font-size: 16px;
          font-weight: 700;

          line-height: 1.2;

          white-space: nowrap;
        }


        .admin-logo-text p {
          margin: 5px 0 0;

          color: #8b909c;

          font-size: 10px;
          font-weight: 500;

          white-space: nowrap;
        }


        /* =================================================
           MOBILE CLOSE BUTTON
        ================================================= */

        .admin-mobile-close {
          display: none;

          position: absolute;

          top: 18px;
          right: 15px;

          width: 34px;
          height: 34px;

          align-items: center;
          justify-content: center;

          border: 1px solid #e8e9ee;

          border-radius: 9px;

          background: #ffffff;

          color: #6b7280;

          cursor: pointer;

          z-index: 10;

          transition: 0.2s ease;
        }


        .admin-mobile-close:hover {
          background: #f6f4ff;

          color: #6546df;

          border-color: #ddd7ff;
        }


        /* =================================================
           PORTAL BADGE
        ================================================= */

        .admin-portal-badge {
          display: flex;
          align-items: center;

          gap: 8px;

          margin: 18px 24px 0;

          color: #6546df;
        }


        .admin-portal-badge span {
          font-size: 10px;
          font-weight: 700;

          letter-spacing: 0.12em;
        }


        /* =================================================
           SIDEBAR CONTENT
        ================================================= */

        .admin-sidebar-content {
          flex: 1;

          min-height: 0;

          overflow-y: auto;

          padding: 5px 16px 15px;

          scrollbar-width: thin;

          scrollbar-color:
            #ddd9f4
            transparent;
        }


        .admin-sidebar-content::-webkit-scrollbar {
          width: 5px;
        }


        .admin-sidebar-content::-webkit-scrollbar-track {
          background: transparent;
        }


        .admin-sidebar-content::-webkit-scrollbar-thumb {
          background: #ddd9f4;

          border-radius: 10px;
        }


        /* =================================================
           SECTIONS
        ================================================= */

        .admin-sidebar-section {
          margin-top: 20px;
        }


        .admin-sidebar-section:first-child {
          margin-top: 18px;
        }


        .admin-section-title {
          margin: 0 8px 8px;

          color: #a3a7b0;

          font-size: 9px;
          font-weight: 700;

          letter-spacing: 0.16em;
        }


        .admin-sidebar-nav {
          display: flex;

          flex-direction: column;

          gap: 3px;
        }


        /* =================================================
           NAV ITEM
        ================================================= */

        .admin-nav-item {
          position: relative;

          display: flex;

          align-items: center;

          width: 100%;

          min-height: 44px;

          padding: 0 12px;

          box-sizing: border-box;

          border-radius: 10px;

          color: #6b7280;

          text-decoration: none;

          transition:
            background 0.2s ease,
            color 0.2s ease;
        }


        .admin-nav-item:hover {
          background: #f8f7fc;

          color: #252631;
        }


        .admin-nav-active {
          background: #f0edff;

          color: #6546df;
        }


        /* =================================================
           ACTIVE LINE
        ================================================= */

        .admin-nav-active::before {
          content: "";

          position: absolute;

          left: 0;

          top: 50%;

          width: 3px;

          height: 30px;

          transform:
            translateY(-50%);

          background: #6546df;

          border-radius:
            0 4px 4px 0;
        }


        /* =================================================
           ICON
        ================================================= */

        .admin-nav-icon {
          width: 22px;

          flex-shrink: 0;

          display: flex;

          align-items: center;
          justify-content: center;

          color: #737b8c;
        }


        .admin-nav-active
        .admin-nav-icon {
          color: #6546df;
        }


        /* =================================================
           LABEL
        ================================================= */

        .admin-nav-label {
          flex: 1;

          min-width: 0;

          margin-left: 10px;

          color: inherit;

          font-size: 13px;

          font-weight: 500;

          white-space: nowrap;

          overflow: hidden;

          text-overflow: ellipsis;
        }


        .admin-nav-active
        .admin-nav-label {
          font-weight: 600;
        }


        /* =================================================
           ARROW
        ================================================= */

        .admin-nav-arrow {
          flex-shrink: 0;

          color: #6546df;

          opacity: 0;

          transform:
            translateX(-3px);

          transition:
            opacity 0.2s ease,
            transform 0.2s ease;
        }


        .admin-nav-active
        .admin-nav-arrow {
          opacity: 1;

          transform:
            translateX(0);
        }


        /* =================================================
           BOTTOM
        ================================================= */

        .admin-sidebar-bottom {
          flex-shrink: 0;

          padding: 10px 12px 12px;

          background: #ffffff;

          border-top: 1px solid #e8e9ee;
        }


        /* =================================================
           PROFILE
        ================================================= */

        .admin-profile {
          display: flex;

          align-items: center;

          gap: 10px;

          padding: 8px;

          border-radius: 10px;

          cursor: pointer;

          transition:
            background 0.2s ease;
        }


        .admin-profile:hover {
          background: #f8f7fc;
        }


        .admin-avatar {
          width: 40px;
          height: 40px;

          flex-shrink: 0;

          display: flex;

          align-items: center;
          justify-content: center;

          border-radius: 50%;

          background: #eeeaff;

          color: #6546df;

          font-size: 14px;

          font-weight: 700;
        }


        .admin-info {
          min-width: 0;

          flex: 1;

          display: flex;

          flex-direction: column;
        }


        .admin-info strong {
          color: #30323a;

          font-size: 13px;

          font-weight: 600;

          white-space: nowrap;

          overflow: hidden;

          text-overflow: ellipsis;
        }


        .admin-info small {
          margin-top: 2px;

          color: #8b909c;

          font-size: 11px;

          white-space: nowrap;
        }


        .admin-profile-arrow {
          flex-shrink: 0;

          color: #9ca1ac;
        }


        /* =================================================
           LOGOUT
        ================================================= */

        .admin-sidebar-logout {
          width: 100%;

          display: flex;

          align-items: center;

          gap: 10px;

          margin-top: 2px;

          padding: 9px 11px;

          border: 0;

          border-radius: 9px;

          background: transparent;

          color: #737985;

          font-family: inherit;

          font-size: 12px;

          font-weight: 500;

          text-align: left;

          cursor: pointer;

          transition:
            background 0.2s ease,
            color 0.2s ease;
        }


        .admin-sidebar-logout:hover {
          background: #fff1f2;

          color: #dc2626;
        }


        /* =================================================
           TABLET
        ================================================= */

        @media (max-width: 900px) {

          .admin-sidebar {
            width: 260px;
          }

        }


        /* =================================================
           MOBILE
        ================================================= */

        @media (max-width: 768px) {

          .admin-sidebar {
            width: 260px;

            left: -270px;

            top: 0;
            bottom: 0;

            height: 100vh;

            z-index: 1100;

            box-shadow:
              8px 0 30px
              rgba(0, 0, 0, 0.08);
          }


          .admin-sidebar.open {
            left: 0;
          }


          .admin-mobile-close {
            display: flex;
          }


          .admin-logo-box {
            margin-top: 16px;

            padding-right: 50px;
          }


          .admin-sidebar-content {
            padding-left: 14px;
            padding-right: 14px;
          }


          .admin-nav-item {
            min-height: 46px;
          }


          .admin-nav-label {
            font-size: 13px;
          }

        }


        /* =================================================
           SMALL PHONE
        ================================================= */

        @media (max-width: 480px) {

          .admin-sidebar {
            width: 270px;

            left: -280px;
          }


          .admin-sidebar.open {
            left: 0;
          }


          .admin-logo-box {
            margin-left: 14px;
            margin-right: 14px;
          }


          .admin-portal-badge {
            margin-left: 20px;
          }

        }

      `}</style>


      {/* =================================================
          SIDEBAR
      ================================================= */}

      <aside
        className={`admin-sidebar ${
          isOpen ? "open" : ""
        }`}
      >

        {/* =================================================
            MOBILE CLOSE
        ================================================= */}

        <button
          type="button"
          className="admin-mobile-close"
          onClick={onClose}
          aria-label="Close sidebar"
        >
          <X
            size={19}
            strokeWidth={2}
          />
        </button>


        {/* =================================================
            LOGO
        ================================================= */}

        <div className="admin-logo-box">

          <div className="admin-logo-circle">
            YS
          </div>

          <div className="admin-logo-text">

            <h2>
              युवा सारथी
            </h2>

            <p>
              सेवा संस्था छत्तीसगढ़
            </p>

          </div>

        </div>


        {/* =================================================
            PORTAL
        ================================================= */}

        <div className="admin-portal-badge">

          <ShieldCheck
            size={15}
            strokeWidth={2}
          />

          <span>
            ADMIN PORTAL
          </span>

        </div>


        {/* =================================================
            CONTENT
        ================================================= */}

        <div className="admin-sidebar-content">

          {/* ================= MAIN MENU ================= */}

          <div className="admin-sidebar-section">

            <div className="admin-section-title">
              MAIN MENU
            </div>

            <nav className="admin-sidebar-nav">

              {mainMenu.map((item) => (
                <SidebarItem
                  key={item.path}
                  item={item}
                  onClose={onClose}
                />
              ))}

            </nav>

          </div>


          {/* ================= MANAGEMENT ================= */}

          <div className="admin-sidebar-section">

            <div className="admin-section-title">
              MANAGEMENT
            </div>

            <nav className="admin-sidebar-nav">

              {managementMenu.map((item) => (
                <SidebarItem
                  key={item.path}
                  item={item}
                  onClose={onClose}
                />
              ))}

            </nav>

          </div>


          {/* ================= SYSTEM ================= */}

          <div className="admin-sidebar-section">

            <div className="admin-section-title">
              SYSTEM
            </div>

            <nav className="admin-sidebar-nav">

              {systemMenu.map((item) => (
                <SidebarItem
                  key={item.path}
                  item={item}
                  onClose={onClose}
                />
              ))}

            </nav>

          </div>

        </div>


        {/* =================================================
            BOTTOM
        ================================================= */}

        <div className="admin-sidebar-bottom">

          {/* PROFILE */}

          <div className="admin-profile">

            <div className="admin-avatar">
              A
            </div>

            <div className="admin-info">

              <strong>
                Aditya Verma
              </strong>

              <small>
                Super Admin
              </small>

            </div>

            <ChevronRight
              size={16}
              className="admin-profile-arrow"
            />

          </div>


          {/* LOGOUT */}

          <button
            type="button"
            className="admin-sidebar-logout"
            onClick={() => {
              alert(
                "Logout functionality will be connected with Firebase."
              );
            }}
          >

            <LogOut
              size={16}
              strokeWidth={1.8}
            />

            <span>
              Logout
            </span>

          </button>

        </div>

      </aside>
    </>
  );
}

export default Sidebar;