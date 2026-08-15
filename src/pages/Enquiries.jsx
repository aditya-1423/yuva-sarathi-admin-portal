import {
  Search,
  Filter,
  Eye,
  Mail,
  Phone,
  MessageSquare,
  CheckCircle,
  Clock,
  Trash2,
} from "lucide-react";

import { useState } from "react";

const enquiries = [
  {
    id: "ENQ-001",
    name: "Rahul Sharma",
    email: "rahul@gmail.com",
    phone: "+91 98765 43210",
    subject: "Membership Information",
    message: "I want to know more about NGO membership.",
    date: "14 May 2025",
    status: "New",
  },
  {
    id: "ENQ-002",
    name: "Priya Sahu",
    email: "priya@gmail.com",
    phone: "+91 98234 56789",
    subject: "Donation Query",
    message: "I would like to donate for education activities.",
    date: "13 May 2025",
    status: "Replied",
  },
  {
    id: "ENQ-003",
    name: "Amit Verma",
    email: "amit@gmail.com",
    phone: "+91 97654 32109",
    subject: "Volunteer Registration",
    message: "How can I join your volunteer program?",
    date: "12 May 2025",
    status: "New",
  },
  {
    id: "ENQ-004",
    name: "Neha Patel",
    email: "neha@gmail.com",
    phone: "+91 96543 21098",
    subject: "Event Participation",
    message: "I want to participate in the upcoming event.",
    date: "11 May 2025",
    status: "Replied",
  },
  {
    id: "ENQ-005",
    name: "Vikas Yadav",
    email: "vikas@gmail.com",
    phone: "+91 95432 10987",
    subject: "General Enquiry",
    message: "Please provide more information about your work.",
    date: "10 May 2025",
    status: "Pending",
  },
  {
    id: "ENQ-006",
    name: "Anjali Singh",
    email: "anjali@gmail.com",
    phone: "+91 94321 09876",
    subject: "Education Program",
    message: "I want to volunteer for your education program.",
    date: "09 May 2025",
    status: "Replied",
  },
];

function Enquiries() {
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("All");

  const filteredEnquiries = enquiries.filter((item) => {
    const matchesSearch =
      item.name.toLowerCase().includes(search.toLowerCase()) ||
      item.email.toLowerCase().includes(search.toLowerCase()) ||
      item.subject.toLowerCase().includes(search.toLowerCase()) ||
      item.id.toLowerCase().includes(search.toLowerCase());

    const matchesStatus =
      status === "All" || item.status === status;

    return matchesSearch && matchesStatus;
  });

  return (
    <div className="enquiries-page">

      {/* Header */}
      <div className="page-heading">
        <div>
          <h1>Enquiries</h1>
          <p>
            Manage messages and enquiries received from visitors.
          </p>
        </div>
      </div>

      {/* Stats */}
      <div className="enquiry-stats">

        <div className="enquiry-stat-card">
          <div className="enquiry-stat-icon purple">
            <MessageSquare size={22} />
          </div>

          <div>
            <span>Total Enquiries</span>
            <strong>186</strong>
            <small>All received messages</small>
          </div>
        </div>

        <div className="enquiry-stat-card">
          <div className="enquiry-stat-icon orange">
            <Clock size={22} />
          </div>

          <div>
            <span>New Enquiries</span>
            <strong>18</strong>
            <small>Need attention</small>
          </div>
        </div>

        <div className="enquiry-stat-card">
          <div className="enquiry-stat-icon green">
            <CheckCircle size={22} />
          </div>

          <div>
            <span>Replied</span>
            <strong>154</strong>
            <small>Successfully handled</small>
          </div>
        </div>

        <div className="enquiry-stat-card">
          <div className="enquiry-stat-icon blue">
            <Mail size={22} />
          </div>

          <div>
            <span>This Month</span>
            <strong>32</strong>
            <small>New messages</small>
          </div>
        </div>

      </div>

      {/* Toolbar */}
      <div className="enquiry-toolbar">

        <div className="enquiry-search">
          <Search size={18} />

          <input
            type="text"
            placeholder="Search name, email, subject..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <div className="enquiry-filter">
          <Filter size={16} />

          <select
            value={status}
            onChange={(e) => setStatus(e.target.value)}
          >
            <option value="All">All Enquiries</option>
            <option value="New">New</option>
            <option value="Pending">Pending</option>
            <option value="Replied">Replied</option>
          </select>
        </div>

      </div>

      {/* Table */}
      <div className="enquiries-card">

        <div className="enquiries-table-wrapper">

          <table className="enquiries-table">

            <thead>
              <tr>
                <th>Visitor</th>
                <th>Subject</th>
                <th>Message</th>
                <th>Date</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>

              {filteredEnquiries.map((item) => (

                <tr key={item.id}>

                  <td>
                    <div className="enquiry-person">

                      <div className="enquiry-avatar">
                        {item.name.charAt(0)}
                      </div>

                      <div>
                        <strong>{item.name}</strong>

                        <span>
                          <Mail size={11} />
                          {item.email}
                        </span>

                        <span>
                          <Phone size={11} />
                          {item.phone}
                        </span>
                      </div>

                    </div>
                  </td>

                  <td>
                    <div className="enquiry-subject">
                      <strong>{item.subject}</strong>
                      <small>{item.id}</small>
                    </div>
                  </td>

                  <td>
                    <div className="enquiry-message">
                      {item.message}
                    </div>
                  </td>

                  <td>
                    <span className="enquiry-date">
                      {item.date}
                    </span>
                  </td>

                  <td>
                    <span
                      className={`enquiry-status ${item.status.toLowerCase()}`}
                    >
                      {item.status}
                    </span>
                  </td>

                  <td>
                    <div className="enquiry-actions">

                      <button title="View">
                        <Eye size={16} />
                      </button>

                      <button title="Reply">
                        <Mail size={16} />
                      </button>

                      <button
                        className="delete-enquiry"
                        title="Delete"
                      >
                        <Trash2 size={16} />
                      </button>

                    </div>
                  </td>

                </tr>

              ))}

            </tbody>

          </table>

          {filteredEnquiries.length === 0 && (
            <div className="enquiry-empty">
              <MessageSquare size={40} />
              <h3>No enquiries found</h3>
              <p>
                Try changing your search or filter.
              </p>
            </div>
          )}

        </div>

        {/* Footer */}
        <div className="enquiry-footer">

          <span>
            Showing {filteredEnquiries.length} of 186 enquiries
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

export default Enquiries;