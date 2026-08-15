import { useState } from "react";
import {
  Users,
  UserPlus,
  Search,
  MoreVertical,
  Phone,
  CheckCircle,
} from "lucide-react";

const members = [
  {
    name: "Ramesh Yadav",
    phone: "9991234567",
    membershipId: "YS-001256",
    joined: "10 May 2025",
    status: "Active",
  },
  {
    name: "Sunita Sahu",
    phone: "9823456789",
    membershipId: "YS-001255",
    joined: "08 May 2025",
    status: "Active",
  },
  {
    name: "Vikram Singh",
    phone: "9756123456",
    membershipId: "YS-001254",
    joined: "05 May 2025",
    status: "Active",
  },
  {
    name: "Kavita Verma",
    phone: "9134567890",
    membershipId: "YS-001253",
    joined: "02 May 2025",
    status: "Active",
  },
  {
    name: "Mahesh Patel",
    phone: "9345678901",
    membershipId: "YS-001252",
    joined: "28 Apr 2025",
    status: "Active",
  },
];

function Members() {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All Members");
  const [currentPage, setCurrentPage] = useState(1);

  const membersPerPage = 5;

  // ================= SEARCH + FILTER =================

  const filteredMembers = members.filter((member) => {
    const searchText = search.toLowerCase();

    const matchesSearch =
      member.name.toLowerCase().includes(searchText) ||
      member.phone.includes(searchText) ||
      member.membershipId.toLowerCase().includes(searchText);

    const matchesFilter =
      filter === "All Members" || member.status === filter;

    return matchesSearch && matchesFilter;
  });

  // ================= PAGINATION =================

  const totalPages = Math.max(
    1,
    Math.ceil(filteredMembers.length / membersPerPage)
  );

  const startIndex = (currentPage - 1) * membersPerPage;

  const paginatedMembers = filteredMembers.slice(
    startIndex,
    startIndex + membersPerPage
  );

  // Search/filter change hone par page 1
  const handleSearch = (value) => {
    setSearch(value);
    setCurrentPage(1);
  };

  const handleFilter = (value) => {
    setFilter(value);
    setCurrentPage(1);
  };

  return (
    <div className="page">

      {/* ================= HEADER ================= */}

      <div className="page-header">

        <div>
          <h1>Members</h1>

          <p>
            Manage all registered members of Yuva Sarathi.
          </p>
        </div>

        <button className="primary-btn">
          <UserPlus size={17} />
          Add New Member
        </button>

      </div>


      {/* ================= STATS ================= */}

      <div className="member-stats">

        <div className="member-stat-card">

          <div className="member-stat-icon purple">
            <Users size={20} />
          </div>

          <div>
            <span>Total Members</span>
            <strong>1,256</strong>
          </div>

        </div>


        <div className="member-stat-card">

          <div className="member-stat-icon green">
            <CheckCircle size={20} />
          </div>

          <div>
            <span>Active Members</span>
            <strong>1,228</strong>
          </div>

        </div>


        <div className="member-stat-card">

          <div className="member-stat-icon blue">
            <UserPlus size={20} />
          </div>

          <div>
            <span>New This Month</span>
            <strong>28</strong>
          </div>

        </div>

      </div>


      {/* ================= TABLE CARD ================= */}

      <div className="card members-card">

        <div className="members-toolbar">

          <div>

            <h3>All Members</h3>

            <span>
              {filteredMembers.length} registered members
            </span>

          </div>


          <div className="member-tools">

            {/* ================= SEARCH ================= */}

            <div className="member-search">

              <Search size={17} />

              <input
                type="text"
                placeholder="Search members..."
                value={search}
                onChange={(e) => handleSearch(e.target.value)}
              />

            </div>


            {/* ================= FILTER ================= */}

            <select
              className="member-filter"
              value={filter}
              onChange={(e) => handleFilter(e.target.value)}
            >

              <option>All Members</option>

              <option>Active</option>

            </select>

          </div>

        </div>


        {/* ================= TABLE ================= */}

        <div className="table-wrapper">

          <table className="members-table">

            <thead>

              <tr>

                <th>MEMBER</th>

                <th>MEMBERSHIP ID</th>

                <th>WHATSAPP</th>

                <th>JOINED DATE</th>

                <th>STATUS</th>

                <th>ACTION</th>

              </tr>

            </thead>


            <tbody>

              {paginatedMembers.length > 0 ? (

                paginatedMembers.map((member) => (

                  <tr key={member.membershipId}>

                    {/* MEMBER */}

                    <td>

                      <div className="member-person">

                        <div className="member-avatar">
                          {member.name.charAt(0)}
                        </div>

                        <div>

                          <strong>
                            {member.name}
                          </strong>

                          <span>
                            Yuva Sarathi Member
                          </span>

                        </div>

                      </div>

                    </td>


                    {/* MEMBERSHIP ID */}

                    <td>

                      <span className="membership-id">
                        {member.membershipId}
                      </span>

                    </td>


                    {/* WHATSAPP */}

                    <td>

                      <div className="phone-number">

                        <Phone size={13} />

                        {member.phone}

                      </div>

                    </td>


                    {/* JOINED DATE */}

                    <td>

                      <span className="joined-date">
                        {member.joined}
                      </span>

                    </td>


                    {/* STATUS */}

                    <td>

                      <span className="status active">

                        <i></i>

                        {member.status}

                      </span>

                    </td>


                    {/* ACTION */}

                    <td>

                      <button
                        className="action-btn"
                        title="More actions"
                        onClick={() =>
                          console.log(
                            "Selected member:",
                            member
                          )
                        }
                      >

                        <MoreVertical size={18} />

                      </button>

                    </td>

                  </tr>

                ))

              ) : (

                <tr>

                  <td
                    colSpan="6"
                    style={{
                      textAlign: "center",
                      padding: "40px",
                    }}
                  >

                    No members found.

                  </td>

                </tr>

              )}

            </tbody>

          </table>

        </div>


        {/* ================= PAGINATION ================= */}

        <div className="table-footer">

          <span>

            {filteredMembers.length > 0
              ? `Showing ${startIndex + 1}–${Math.min(
                  startIndex + membersPerPage,
                  filteredMembers.length
                )} of ${filteredMembers.length} members`
              : "Showing 0 members"}

          </span>


          <div className="pagination">

            {/* PREVIOUS */}

            <button
              disabled={currentPage === 1}
              onClick={() =>
                setCurrentPage((page) => page - 1)
              }
            >
              Previous
            </button>


            {/* PAGE NUMBERS */}

            {Array.from(
              { length: totalPages },
              (_, index) => index + 1
            ).map((page) => (

              <button
                key={page}
                className={
                  currentPage === page
                    ? "current-page"
                    : ""
                }
                onClick={() => setCurrentPage(page)}
              >
                {page}
              </button>

            ))}


            {/* NEXT */}

            <button
              disabled={currentPage === totalPages}
              onClick={() =>
                setCurrentPage((page) => page + 1)
              }
            >
              Next
            </button>

          </div>

        </div>

      </div>

    </div>
  );
}

export default Members;