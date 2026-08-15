import {
  Search,
  Plus,
  Shield,
  Mail,
  MoreVertical,
  Edit,
  Trash2,
  UserCheck,
  UserX,
} from "lucide-react";

import { useState } from "react";

const admins = [
  {
    id: 1,
    name: "Aditya Verma",
    email: "adityaverma1325@gmail.com",
    role: "Super Admin",
    status: "Active",
    lastLogin: "Today, 10:42 AM",
  },
  {
    id: 2,
    name: "Rahul Sharma",
    email: "rahul@yuvsarathi.org",
    role: "Content Manager",
    status: "Active",
    lastLogin: "Today, 09:15 AM",
  },
  {
    id: 3,
    name: "Priya Sahu",
    email: "priya@yuvsarathi.org",
    role: "Membership Manager",
    status: "Active",
    lastLogin: "Yesterday, 06:32 PM",
  },
  {
    id: 4,
    name: "Amit Verma",
    email: "amit@yuvsarathi.org",
    role: "Event Manager",
    status: "Inactive",
    lastLogin: "08 May 2025",
  },
  {
    id: 5,
    name: "Neha Patel",
    email: "neha@yuvsarathi.org",
    role: "Content Manager",
    status: "Active",
    lastLogin: "07 May 2025",
  },
];

function AdminUsers() {
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("All");

  const filteredAdmins = admins.filter((admin) => {
    const matchesSearch =
      admin.name.toLowerCase().includes(search.toLowerCase()) ||
      admin.email.toLowerCase().includes(search.toLowerCase()) ||
      admin.role.toLowerCase().includes(search.toLowerCase());

    const matchesStatus =
      status === "All" || admin.status === status;

    return matchesSearch && matchesStatus;
  });

  return (
    <div className="admin-users-page">

      {/* Header */}
      <div className="page-heading">
        <div>
          <h1>Admin Users</h1>
          <p>
            Manage administrators and their portal permissions.
          </p>
        </div>

        <button className="primary-btn">
          <Plus size={18} />
          Add Admin
        </button>
      </div>

      {/* Stats */}
      <div className="admin-user-stats">

        <div className="admin-user-stat">
          <div className="admin-user-stat-icon purple">
            <Shield size={22} />
          </div>

          <div>
            <span>Total Admins</span>
            <strong>5</strong>
            <small>Registered accounts</small>
          </div>
        </div>

        <div className="admin-user-stat">
          <div className="admin-user-stat-icon green">
            <UserCheck size={22} />
          </div>

          <div>
            <span>Active Admins</span>
            <strong>4</strong>
            <small>Currently active</small>
          </div>
        </div>

        <div className="admin-user-stat">
          <div className="admin-user-stat-icon orange">
            <UserX size={22} />
          </div>

          <div>
            <span>Inactive</span>
            <strong>1</strong>
            <small>Access disabled</small>
          </div>
        </div>

        <div className="admin-user-stat">
          <div className="admin-user-stat-icon blue">
            <Shield size={22} />
          </div>

          <div>
            <span>Roles</span>
            <strong>4</strong>
            <small>Permission groups</small>
          </div>
        </div>

      </div>

      {/* Toolbar */}
      <div className="admin-users-toolbar">

        <div className="admin-user-search">
          <Search size={18} />

          <input
            type="text"
            placeholder="Search admin name, email or role..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <select
          className="admin-status-filter"
          value={status}
          onChange={(e) => setStatus(e.target.value)}
        >
          <option value="All">All Admins</option>
          <option value="Active">Active</option>
          <option value="Inactive">Inactive</option>
        </select>

      </div>

      {/* Admin Table */}
      <div className="admin-users-card">

        <div className="admin-users-table-wrapper">

          <table className="admin-users-table">

            <thead>
              <tr>
                <th>Administrator</th>
                <th>Role</th>
                <th>Status</th>
                <th>Last Login</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>

              {filteredAdmins.map((admin) => (

                <tr key={admin.id}>

                  <td>
                    <div className="admin-person">

                      <div className="admin-avatar">
                        {admin.name.charAt(0)}
                      </div>

                      <div>
                        <strong>{admin.name}</strong>

                        <span>
                          <Mail size={11} />
                          {admin.email}
                        </span>
                      </div>

                    </div>
                  </td>

                  <td>
                    <span className="admin-role">
                      <Shield size={13} />
                      {admin.role}
                    </span>
                  </td>

                  <td>
                    <span
                      className={`admin-account-status ${admin.status.toLowerCase()}`}
                    >
                      <span></span>
                      {admin.status}
                    </span>
                  </td>

                  <td>
                    <span className="last-login">
                      {admin.lastLogin}
                    </span>
                  </td>

                  <td>
                    <div className="admin-actions">

                      <button title="Edit">
                        <Edit size={16} />
                      </button>

                      <button title="More">
                        <MoreVertical size={16} />
                      </button>

                      {admin.id !== 1 && (
                        <button
                          className="admin-delete"
                          title="Delete"
                        >
                          <Trash2 size={16} />
                        </button>
                      )}

                    </div>
                  </td>

                </tr>

              ))}

            </tbody>

          </table>

          {filteredAdmins.length === 0 && (
            <div className="admin-empty">
              <Shield size={40} />
              <h3>No administrators found</h3>
              <p>
                Try changing your search or filter.
              </p>
            </div>
          )}

        </div>

        <div className="admin-users-footer">
          Showing {filteredAdmins.length} of {admins.length} administrators

          <div className="pagination">
            <button>‹</button>
            <button className="current-page">1</button>
            <button>2</button>
            <button>›</button>
          </div>
        </div>

      </div>

    </div>
  );
}

export default AdminUsers;