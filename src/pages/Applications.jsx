import {
  Search,
  Filter,
  Eye,
  Check,
  X,
  Users,
  Clock,
  CheckCircle,
  XCircle,
  ChevronDown,
} from "lucide-react";

import { useState } from "react";

const applications = [
  {
    id: "YS-2025-001",
    name: "Ramesh Yadav",
    phone: "9991234567",
    email: "ramesh@example.com",
    location: "Kawardha, Chhattisgarh",
    date: "14 May 2025",
    status: "Pending",
  },
  {
    id: "YS-2025-002",
    name: "Sunita Sahu",
    phone: "9823456789",
    email: "sunita@example.com",
    location: "Bemetara, Chhattisgarh",
    date: "14 May 2025",
    status: "Pending",
  },
  {
    id: "YS-2025-003",
    name: "Vikram Singh",
    phone: "9756123456",
    email: "vikram@example.com",
    location: "Kawardha, Chhattisgarh",
    date: "13 May 2025",
    status: "Approved",
  },
  {
    id: "YS-2025-004",
    name: "Kavita Verma",
    phone: "9134567890",
    email: "kavita@example.com",
    location: "Durg, Chhattisgarh",
    date: "13 May 2025",
    status: "Pending",
  },
  {
    id: "YS-2025-005",
    name: "Mahesh Patel",
    phone: "9345678901",
    email: "mahesh@example.com",
    location: "Raipur, Chhattisgarh",
    date: "12 May 2025",
    status: "Rejected",
  },
  {
    id: "YS-2025-006",
    name: "Priya Sahu",
    phone: "9876543210",
    email: "priya@example.com",
    location: "Rajnandgaon, Chhattisgarh",
    date: "11 May 2025",
    status: "Approved",
  },
];

function Applications() {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");

  const filteredApplications = applications.filter((application) => {
    const matchesSearch =
      application.name.toLowerCase().includes(search.toLowerCase()) ||
      application.phone.includes(search) ||
      application.id.toLowerCase().includes(search.toLowerCase());

    const matchesFilter =
      filter === "All" || application.status === filter;

    return matchesSearch && matchesFilter;
  });

  return (
    <div className="applications-page">

      {/* Page Header */}
      <div className="page-heading">
        <div>
          <h1>Membership Applications</h1>
          <p>
            Review and manage incoming membership applications.
          </p>
        </div>

        <button className="primary-btn">
          <Users size={18} />
          Add Member
        </button>
      </div>

      {/* Statistics */}
      <div className="application-stats">

        <div className="application-stat">
          <div className="application-stat-icon purple">
            <Users size={22} />
          </div>

          <div>
            <span>Total Applications</span>
            <strong>156</strong>
          </div>
        </div>

        <div className="application-stat">
          <div className="application-stat-icon orange">
            <Clock size={22} />
          </div>

          <div>
            <span>Pending</span>
            <strong>28</strong>
          </div>
        </div>

        <div className="application-stat">
          <div className="application-stat-icon green">
            <CheckCircle size={22} />
          </div>

          <div>
            <span>Approved</span>
            <strong>116</strong>
          </div>
        </div>

        <div className="application-stat">
          <div className="application-stat-icon red">
            <XCircle size={22} />
          </div>

          <div>
            <span>Rejected</span>
            <strong>12</strong>
          </div>
        </div>

      </div>

      {/* Main Card */}
      <div className="applications-card">

        {/* Toolbar */}
        <div className="applications-toolbar">

          <div className="application-search">
            <Search size={18} />

            <input
              type="text"
              placeholder="Search by name, phone or application ID..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <div className="filter-wrapper">
            <Filter size={17} />

            <select
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
            >
              <option value="All">All Applications</option>
              <option value="Pending">Pending</option>
              <option value="Approved">Approved</option>
              <option value="Rejected">Rejected</option>
            </select>

            <ChevronDown size={15} />
          </div>

        </div>

        {/* Table */}
        <div className="applications-table-wrapper">

          <table className="applications-table">

            <thead>
              <tr>
                <th>Applicant</th>
                <th>Application ID</th>
                <th>WhatsApp</th>
                <th>Location</th>
                <th>Applied On</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>

              {filteredApplications.map((application) => (

                <tr key={application.id}>

                  <td>
                    <div className="applicant-cell">

                      <div className="applicant-avatar">
                        {application.name.charAt(0)}
                      </div>

                      <div>
                        <strong>{application.name}</strong>
                        <span>{application.email}</span>
                      </div>

                    </div>
                  </td>

                  <td>
                    <span className="application-id">
                      {application.id}
                    </span>
                  </td>

                  <td>
                    <span className="phone-number">
                      {application.phone}
                    </span>
                  </td>

                  <td>{application.location}</td>

                  <td>{application.date}</td>

                  <td>
                    <span
                      className={`status-badge ${application.status.toLowerCase()}`}
                    >
                      {application.status}
                    </span>
                  </td>

                  <td>

                    <div className="application-actions">

                      <button
                        className="view-action"
                        title="View Application"
                      >
                        <Eye size={17} />
                      </button>

                      {application.status === "Pending" && (
                        <>
                          <button
                            className="approve-action"
                            title="Approve"
                          >
                            <Check size={17} />
                          </button>

                          <button
                            className="reject-action"
                            title="Reject"
                          >
                            <X size={17} />
                          </button>
                        </>
                      )}

                    </div>

                  </td>

                </tr>

              ))}

            </tbody>

          </table>

          {filteredApplications.length === 0 && (
            <div className="no-results">
              No applications found.
            </div>
          )}

        </div>

        {/* Footer */}
        <div className="table-footer">

          <span>
            Showing {filteredApplications.length} of 156 applications
          </span>

          <div className="pagination">
            <button>‹</button>
            <button className="current-page">1</button>
            <button>2</button>
            <button>3</button>
            <button>4</button>
            <button>›</button>
          </div>

        </div>

      </div>

    </div>
  );
}

export default Applications;