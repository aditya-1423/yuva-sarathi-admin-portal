import {
  Users,
  UserPlus,
  IndianRupee,
  Image,
  Check,
  X,
  UserRoundPlus,
  Upload,
  CalendarPlus,
  Megaphone,
  Heart,
} from "lucide-react";

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

import StatCard from "./StatCard";

const chartData = [
  { day: "1 May", amount: 1500 },
  { day: "3 May", amount: 4200 },
  { day: "5 May", amount: 6500 },
  { day: "7 May", amount: 9800 },
  { day: "8 May", amount: 12800 },
  { day: "10 May", amount: 8700 },
  { day: "11 May", amount: 9200 },
  { day: "13 May", amount: 11200 },
  { day: "14 May", amount: 18450 },
];

const applications = [
  ["Ramesh Yadav", "9991234567", "2 hours ago"],
  ["Sunita Sahu", "9823456789", "5 hours ago"],
  ["Vikram Singh", "9756123456", "1 day ago"],
  ["Kavita Verma", "9134567890", "1 day ago"],
  ["Mahesh Patel", "9345678901", "2 days ago"],
];

const donations = [
  ["Amit Kumar", "₹2,100", "Today"],
  ["Neha Singh", "₹1,500", "Today"],
  ["Rohit Verma", "₹1,001", "Yesterday"],
  ["Priya Sahu", "₹2,500", "Yesterday"],
];

function Dashboard() {
  return (
    <>
      <div className="welcome">
        <div>
          <h1>Welcome back, Admin! 👋</h1>
          <p>Here's what's happening with your organization today.</p>
        </div>

        <button className="date-btn">📅 14 May 2025⌄</button>
      </div>

      <div className="stats">
        <StatCard
          icon={<Users />}
          title="Total Members"
          value="1,256"
          change="↑ 12 this month"
          type="purple"
        />

        <StatCard
          icon={<UserPlus />}
          title="Pending Applications"
          value="28"
          change="↑ 5 new today"
          type="green"
        />

        <StatCard
          icon={<IndianRupee />}
          title="Total Donations"
          value="₹85,450"
          change="↑ 18% this month"
          type="blue"
        />

        <StatCard
          icon={<Image />}
          title="Gallery Images"
          value="1,048"
          change="↑ 23 new"
          type="orange"
        />
      </div>

      <div className="dashboard-grid">
        <section className="card chart-card">
          <div className="card-header">
            <h3>Donations Overview</h3>
            <button>This Month⌄</button>
          </div>

          <ResponsiveContainer width="100%" height={280}>
            <LineChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="day" />
              <YAxis />
              <Tooltip />
              <Line
                type="monotone"
                dataKey="amount"
                stroke="#6d4be8"
                strokeWidth={3}
                dot={{ r: 4 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </section>

        <section className="card">
          <div className="card-header">
            <h3>Recent Membership Applications</h3>
            <button>View All</button>
          </div>

          <div className="application-list">
            {applications.map((app, i) => (
              <div className="application" key={i}>
                <div className="person-icon">
                  <Users size={18} />
                </div>

                <div className="person-info">
                  <strong>{app[0]}</strong>
                  <span>WhatsApp: {app[1]}</span>
                </div>

                <span className="time">{app[2]}</span>

                <button className="approve">
                  <Check size={17} />
                </button>

                <button className="reject">
                  <X size={17} />
                </button>
              </div>
            ))}
          </div>
        </section>
      </div>

      <div className="bottom-grid">
        <section className="card membership-card">
          <h3>Membership Status</h3>

          <div className="membership-content">
            <div className="donut">
              <div className="donut-inner">
                <strong>92%</strong>
              </div>
            </div>

            <div className="legend">
              <p><i className="dot green-dot" /> Active Members <b>1,228</b></p>
              <p><i className="dot orange-dot" /> Pending <b>28</b></p>
              <p><i className="dot red-dot" /> Rejected <b>12</b></p>
            </div>
          </div>
        </section>

        <section className="card quick-card">
          <h3>Quick Actions</h3>

          <div className="quick-actions">
            <button>
              <UserRoundPlus />
              Add New Member
            </button>

            <button>
              <Upload />
              Upload Images
            </button>

            <button>
              <CalendarPlus />
              Create Event
            </button>

            <button>
              <Megaphone />
              Send Notice
            </button>
          </div>
        </section>

        <section className="card">
          <div className="card-header">
            <h3>Recent Donations</h3>
            <button>View All</button>
          </div>

          <div className="donation-list">
            {donations.map((item, i) => (
              <div className="donation" key={i}>
                <div className="heart">
                  <Heart size={17} />
                </div>

                <strong>{item[0]}</strong>
                <b>{item[1]}</b>
                <span>{item[2]}</span>
              </div>
            ))}
          </div>
        </section>
      </div>

      <footer>
        © 2025 Yuva Sarthi Seva Sanstha Chhattisgarh. All rights reserved.
        <span>Developed with ❤️ by Aditya Verma</span>
      </footer>
    </>
  );
}

export default Dashboard;