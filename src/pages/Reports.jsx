import {
  Download,
  TrendingUp,
  Users,
  IndianRupee,
  CalendarDays,
  UserPlus,
  BarChart3,
} from "lucide-react";

import {
  BarChart,
  Bar,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend,
} from "recharts";

const monthlyData = [
  { month: "Jan", members: 42, donations: 32000 },
  { month: "Feb", members: 55, donations: 41000 },
  { month: "Mar", members: 68, donations: 52000 },
  { month: "Apr", members: 74, donations: 47000 },
  { month: "May", members: 91, donations: 68000 },
  { month: "Jun", members: 105, donations: 79000 },
];

const donationData = [
  { name: "Education", value: 35 },
  { name: "Health", value: 25 },
  { name: "Environment", value: 20 },
  { name: "Other", value: 20 },
];

const eventData = [
  { month: "Jan", events: 4 },
  { month: "Feb", events: 6 },
  { month: "Mar", events: 8 },
  { month: "Apr", events: 7 },
  { month: "May", events: 10 },
  { month: "Jun", events: 12 },
];

function Reports() {
  return (
    <div className="reports-page">

      {/* Header */}
      <div className="page-heading">

        <div>
          <h1>Reports & Analytics</h1>

          <p>
            Monitor NGO performance, memberships, donations and events.
          </p>
        </div>

        <button className="primary-btn">
          <Download size={17} />
          Export Report
        </button>

      </div>

      {/* Stats */}
      <div className="report-stats">

        <div className="report-stat-card">

          <div className="report-stat-icon purple">
            <Users size={22} />
          </div>

          <div>
            <span>Total Members</span>
            <strong>1,284</strong>

            <small className="positive">
              <TrendingUp size={12} />
              12.8% this month
            </small>
          </div>

        </div>

        <div className="report-stat-card">

          <div className="report-stat-icon green">
            <IndianRupee size={22} />
          </div>

          <div>
            <span>Total Donations</span>
            <strong>₹4.82L</strong>

            <small className="positive">
              <TrendingUp size={12} />
              18.4% this month
            </small>
          </div>

        </div>

        <div className="report-stat-card">

          <div className="report-stat-icon orange">
            <CalendarDays size={22} />
          </div>

          <div>
            <span>Total Events</span>
            <strong>48</strong>

            <small className="positive">
              <TrendingUp size={12} />
              20.0% this month
            </small>
          </div>

        </div>

        <div className="report-stat-card">

          <div className="report-stat-icon blue">
            <UserPlus size={22} />
          </div>

          <div>
            <span>New Members</span>
            <strong>105</strong>

            <small className="positive">
              <TrendingUp size={12} />
              14.2% this month
            </small>
          </div>

        </div>

      </div>

      {/* Charts Row */}
      <div className="reports-chart-grid">

        {/* Membership Chart */}
        <div className="report-card large-chart">

          <div className="report-card-header">

            <div>
              <h2>Membership Growth</h2>
              <p>New members registered over the last 6 months.</p>
            </div>

            <select className="report-select">
              <option>Last 6 Months</option>
              <option>Last 12 Months</option>
              <option>This Year</option>
            </select>

          </div>

          <div className="chart-container">

            <ResponsiveContainer width="100%" height="100%">

              <LineChart data={monthlyData}>

                <CartesianGrid
                  strokeDasharray="3 3"
                  vertical={false}
                  stroke="#eeeef3"
                />

                <XAxis
                  dataKey="month"
                  axisLine={false}
                  tickLine={false}
                  tick={{ fontSize: 10, fill: "#8b93a0" }}
                />

                <YAxis
                  axisLine={false}
                  tickLine={false}
                  tick={{ fontSize: 10, fill: "#8b93a0" }}
                />

                <Tooltip />

                <Line
                  type="monotone"
                  dataKey="members"
                  stroke="#6246d9"
                  strokeWidth={3}
                  dot={{ r: 4 }}
                  activeDot={{ r: 6 }}
                />

              </LineChart>

            </ResponsiveContainer>

          </div>

        </div>

        {/* Donation Chart */}
        <div className="report-card">

          <div className="report-card-header">

            <div>
              <h2>Donation Distribution</h2>
              <p>Donation allocation by category.</p>
            </div>

          </div>

          <div className="donation-chart">

            <ResponsiveContainer width="100%" height="100%">

              <PieChart>

                <Pie
                  data={donationData}
                  dataKey="value"
                  nameKey="name"
                  cx="50%"
                  cy="45%"
                  innerRadius={55}
                  outerRadius={82}
                  paddingAngle={3}
                >

                  {donationData.map((entry, index) => (
                    <Cell
                      key={index}
                      fill={
                        [
                          "#6246d9",
                          "#35a866",
                          "#e99b2e",
                          "#4d7edb",
                        ][index]
                      }
                    />
                  ))}

                </Pie>

                <Tooltip />

                <Legend
                  verticalAlign="bottom"
                  iconSize={8}
                  wrapperStyle={{
                    fontSize: "10px",
                  }}
                />

              </PieChart>

            </ResponsiveContainer>

          </div>

        </div>

      </div>

      {/* Bottom Charts */}
      <div className="reports-bottom-grid">

        {/* Donations */}
        <div className="report-card">

          <div className="report-card-header">

            <div>
              <h2>Donation Overview</h2>
              <p>Monthly donation performance.</p>
            </div>

          </div>

          <div className="chart-container small">

            <ResponsiveContainer width="100%" height="100%">

              <BarChart data={monthlyData}>

                <CartesianGrid
                  strokeDasharray="3 3"
                  vertical={false}
                  stroke="#eeeef3"
                />

                <XAxis
                  dataKey="month"
                  axisLine={false}
                  tickLine={false}
                  tick={{ fontSize: 10, fill: "#8b93a0" }}
                />

                <YAxis
                  axisLine={false}
                  tickLine={false}
                  tick={{ fontSize: 10, fill: "#8b93a0" }}
                />

                <Tooltip />

                <Bar
                  dataKey="donations"
                  fill="#6246d9"
                  radius={[5, 5, 0, 0]}
                />

              </BarChart>

            </ResponsiveContainer>

          </div>

        </div>

        {/* Events */}
        <div className="report-card">

          <div className="report-card-header">

            <div>
              <h2>Event Activity</h2>
              <p>Events conducted each month.</p>
            </div>

          </div>

          <div className="chart-container small">

            <ResponsiveContainer width="100%" height="100%">

              <BarChart data={eventData}>

                <CartesianGrid
                  strokeDasharray="3 3"
                  vertical={false}
                  stroke="#eeeef3"
                />

                <XAxis
                  dataKey="month"
                  axisLine={false}
                  tickLine={false}
                  tick={{ fontSize: 10, fill: "#8b93a0" }}
                />

                <YAxis
                  axisLine={false}
                  tickLine={false}
                  tick={{ fontSize: 10, fill: "#8b93a0" }}
                />

                <Tooltip />

                <Bar
                  dataKey="events"
                  fill="#e99b2e"
                  radius={[5, 5, 0, 0]}
                />

              </BarChart>

            </ResponsiveContainer>

          </div>

        </div>

      </div>

      {/* Summary */}
      <div className="report-summary">

        <div className="report-summary-icon">
          <BarChart3 size={23} />
        </div>

        <div>
          <h3>Overall Performance</h3>

          <p>
            Your NGO has shown consistent growth in membership,
            donations and community events during the last six months.
          </p>
        </div>

        <div className="summary-highlight">

          <strong>+18.4%</strong>

          <span>Overall Growth</span>

        </div>

      </div>

    </div>
  );
}

export default Reports;