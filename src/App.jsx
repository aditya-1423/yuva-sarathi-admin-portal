import { HashRouter, Routes, Route } from "react-router-dom";

import Sidebar from "./components/Sidebar";
import Navbar from "./components/Navbar";
import Dashboard from "./components/Dashboard";

import Members from "./pages/Members";
import Applications from "./pages/Applications";
import Donations from "./pages/Donations";
import Gallery from "./pages/Gallery";
import Events from "./pages/Events";
import Enquiries from "./pages/Enquiries";
import AdminUsers from "./pages/AdminUsers";
import Reports from "./pages/Reports";
import Settings from "./pages/Settings";

import "./index.css";
import { useState } from "react";

function App() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const openSidebar = () => {
    setSidebarOpen(true);
  };

  const closeSidebar = () => {
    setSidebarOpen(false);
  };

  return (
    <HashRouter>
      <div className="app">

        {/* MOBILE OVERLAY */}
        {sidebarOpen && (
          <div
            className="sidebar-overlay"
            onClick={closeSidebar}
          />
        )}

        {/* SIDEBAR */}
        <Sidebar
          isOpen={sidebarOpen}
          onClose={closeSidebar}
        />

        {/* MAIN AREA */}
        <div className="main">

          {/* NAVBAR */}
          <Navbar
            onMenuClick={openSidebar}
          />

          {/* CONTENT */}
          <main className="content">

            <Routes>

              {/* Dashboard */}
              <Route
                path="/"
                element={<Dashboard />}
              />

              {/* Main Management */}
              <Route
                path="/applications"
                element={<Applications />}
              />

              <Route
                path="/members"
                element={<Members />}
              />

              <Route
                path="/donations"
                element={<Donations />}
              />

              <Route
                path="/gallery"
                element={<Gallery />}
              />

              {/* Activities */}
              <Route
                path="/events"
                element={<Events />}
              />

              <Route
                path="/enquiries"
                element={<Enquiries />}
              />

              {/* System */}
              <Route
                path="/reports"
                element={<Reports />}
              />

              <Route
                path="/admin-users"
                element={<AdminUsers />}
              />

              <Route
                path="/settings"
                element={<Settings />}
              />

            </Routes>

          </main>

        </div>

      </div>
    </HashRouter>
  );
}

export default App;