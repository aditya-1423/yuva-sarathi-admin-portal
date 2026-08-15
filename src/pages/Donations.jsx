import {
  Search,
  Filter,
  IndianRupee,
  TrendingUp,
  CalendarDays,
  Heart,
  Eye,
  Download,
} from "lucide-react";

import { useState } from "react";

const donations = [
  {
    id: "DON-2025-001",
    name: "Amit Kumar",
    phone: "9812345678",
    amount: 2100,
    date: "14 May 2025",
    purpose: "General Donation",
    status: "Verified",
  },
  {
    id: "DON-2025-002",
    name: "Neha Singh",
    phone: "9823456789",
    amount: 1500,
    date: "14 May 2025",
    purpose: "Education",
    status: "Verified",
  },
  {
    id: "DON-2025-003",
    name: "Rohit Verma",
    phone: "9756123456",
    amount: 1001,
    date: "13 May 2025",
    purpose: "Health Camp",
    status: "Pending",
  },
  {
    id: "DON-2025-004",
    name: "Priya Sahu",
    phone: "9876543210",
    amount: 2500,
    date: "13 May 2025",
    purpose: "General Donation",
    status: "Verified",
  },
  {
    id: "DON-2025-005",
    name: "Vivek Sharma",
    phone: "9345678901",
    amount: 5000,
    date: "12 May 2025",
    purpose: "Education",
    status: "Verified",
  },
  {
    id: "DON-2025-006",
    name: "Anjali Patel",
    phone: "9134567890",
    amount: 1100,
    date: "11 May 2025",
    purpose: "Environment",
    status: "Pending",
  },
  {
    id: "DON-2025-007",
    name: "Manish Yadav",
    phone: "9991234567",
    amount: 3100,
    date: "10 May 2025",
    purpose: "General Donation",
    status: "Verified",
  },
];

function Donations() {
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("All");

  const filteredDonations = donations.filter((donation) => {
    const matchesSearch =
      donation.name.toLowerCase().includes(search.toLowerCase()) ||
      donation.id.toLowerCase().includes(search.toLowerCase()) ||
      donation.phone.includes(search);

    const matchesStatus =
      status === "All" || donation.status === status;

    return matchesSearch && matchesStatus;
  });

  return (
    <div className="donations-page">

      {/* Header */}
      <div className="page-heading">
        <div>
          <h1>Donations</h1>
          <p>
            Track and manage donations received by the organization.
          </p>
        </div>

        <button className="secondary-btn">
          <Download size={17} />
          Export Report
        </button>
      </div>

      {/* Stats */}
      <div className="donation-stats">

        <div className="donation-stat-card">
          <div className="donation-stat-icon purple">
            <IndianRupee size={22} />
          </div>

          <div>
            <span>Total Donations</span>
            <strong>₹85,450</strong>
            <small>↑ 18% this month</small>
          </div>
        </div>

        <div className="donation-stat-card">
          <div className="donation-stat-icon green">
            <TrendingUp size={22} />
          </div>

          <div>
            <span>This Month</span>
            <strong>₹32,850</strong>
            <small>↑ 12% from last month</small>
          </div>
        </div>

        <div className="donation-stat-card">
          <div className="donation-stat-icon blue">
            <CalendarDays size={22} />
          </div>

          <div>
            <span>Total Transactions</span>
            <strong>248</strong>
            <small>24 this month</small>
          </div>
        </div>

        <div className="donation-stat-card">
          <div className="donation-stat-icon orange">
            <Heart size={22} />
          </div>

          <div>
            <span>Average Donation</span>
            <strong>₹1,840</strong>
            <small>Per transaction</small>
          </div>
        </div>

      </div>

      {/* Donation Table */}
      <div className="donations-card">

        <div className="donations-toolbar">

          <div className="donation-search">
            <Search size={18} />

            <input
              type="text"
              placeholder="Search donor, ID or phone..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <div className="donation-filter">
            <Filter size={16} />

            <select
              value={status}
              onChange={(e) => setStatus(e.target.value)}
            >
              <option value="All">All Donations</option>
              <option value="Verified">Verified</option>
              <option value="Pending">Pending</option>
            </select>
          </div>

        </div>

        <div className="donations-table-wrapper">

          <table className="donations-table">

            <thead>
              <tr>
                <th>Donor</th>
                <th>Donation ID</th>
                <th>Amount</th>
                <th>Purpose</th>
                <th>Date</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>

              {filteredDonations.map((donation) => (

                <tr key={donation.id}>

                  <td>
                    <div className="donor-cell">

                      <div className="donor-avatar">
                        {donation.name.charAt(0)}
                      </div>

                      <div>
                        <strong>{donation.name}</strong>
                        <span>{donation.phone}</span>
                      </div>

                    </div>
                  </td>

                  <td>
                    <span className="donation-id">
                      {donation.id}
                    </span>
                  </td>

                  <td>
                    <strong className="donation-amount">
                      ₹{donation.amount.toLocaleString("en-IN")}
                    </strong>
                  </td>

                  <td>
                    <span className="purpose-badge">
                      {donation.purpose}
                    </span>
                  </td>

                  <td>{donation.date}</td>

                  <td>
                    <span
                      className={`donation-status ${donation.status.toLowerCase()}`}
                    >
                      {donation.status}
                    </span>
                  </td>

                  <td>
                    <button className="donation-view">
                      <Eye size={17} />
                    </button>
                  </td>

                </tr>

              ))}

            </tbody>

          </table>

          {filteredDonations.length === 0 && (
            <div className="no-results">
              No donations found.
            </div>
          )}

        </div>

        <div className="table-footer">

          <span>
            Showing {filteredDonations.length} of 248 transactions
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

export default Donations;