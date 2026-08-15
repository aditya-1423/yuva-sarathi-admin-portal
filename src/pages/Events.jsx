import {
  Search,
  Plus,
  CalendarDays,
  MapPin,
  Users,
  Eye,
  Pencil,
  Trash2,
} from "lucide-react";

import { useState } from "react";

const events = [
  {
    id: 1,
    title: "Blood Donation Camp",
    date: "18 May 2025",
    time: "10:00 AM - 2:00 PM",
    location: "Kawardha, Chhattisgarh",
    attendees: 124,
    status: "Upcoming",
  },
  {
    id: 2,
    title: "Tree Plantation Drive",
    date: "25 May 2025",
    time: "8:00 AM - 11:00 AM",
    location: "Kawardha Forest Area",
    attendees: 86,
    status: "Upcoming",
  },
  {
    id: 3,
    title: "Education Awareness Camp",
    date: "10 May 2025",
    time: "11:00 AM - 3:00 PM",
    location: "Bemetara, Chhattisgarh",
    attendees: 156,
    status: "Completed",
  },
  {
    id: 4,
    title: "Cleanliness Campaign",
    date: "05 May 2025",
    time: "7:00 AM - 10:00 AM",
    location: "Kawardha City",
    attendees: 98,
    status: "Completed",
  },
  {
    id: 5,
    title: "Women Empowerment Workshop",
    date: "30 May 2025",
    time: "12:00 PM - 4:00 PM",
    location: "Raipur, Chhattisgarh",
    attendees: 75,
    status: "Upcoming",
  },
  {
    id: 6,
    title: "Health Awareness Program",
    date: "02 June 2025",
    time: "10:00 AM - 1:00 PM",
    location: "Durg, Chhattisgarh",
    attendees: 110,
    status: "Upcoming",
  },
];

function Events() {
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("All");

  const filteredEvents = events.filter((event) => {
    const matchesSearch = event.title
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesStatus =
      status === "All" || event.status === status;

    return matchesSearch && matchesStatus;
  });

  return (
    <div className="events-page">

      {/* Header */}
      <div className="page-heading">
        <div>
          <h1>Events</h1>
          <p>
            Create and manage NGO events and activities.
          </p>
        </div>

        <button className="primary-btn">
          <Plus size={18} />
          Create Event
        </button>
      </div>

      {/* Stats */}
      <div className="events-stats">

        <div className="event-stat">
          <div className="event-stat-icon purple">
            <CalendarDays size={22} />
          </div>

          <div>
            <span>Total Events</span>
            <strong>48</strong>
            <small>All activities</small>
          </div>
        </div>

        <div className="event-stat">
          <div className="event-stat-icon orange">
            <CalendarDays size={22} />
          </div>

          <div>
            <span>Upcoming</span>
            <strong>12</strong>
            <small>Scheduled events</small>
          </div>
        </div>

        <div className="event-stat">
          <div className="event-stat-icon green">
            <CalendarDays size={22} />
          </div>

          <div>
            <span>Completed</span>
            <strong>36</strong>
            <small>Successfully completed</small>
          </div>
        </div>

        <div className="event-stat">
          <div className="event-stat-icon blue">
            <Users size={22} />
          </div>

          <div>
            <span>Total Participants</span>
            <strong>2,480</strong>
            <small>Across all events</small>
          </div>
        </div>

      </div>

      {/* Toolbar */}
      <div className="events-toolbar">

        <div className="event-search">
          <Search size={18} />

          <input
            type="text"
            placeholder="Search events..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <select
          className="event-status-filter"
          value={status}
          onChange={(e) => setStatus(e.target.value)}
        >
          <option value="All">All Events</option>
          <option value="Upcoming">Upcoming</option>
          <option value="Completed">Completed</option>
        </select>

      </div>

      {/* Events Grid */}
      <div className="events-grid">

        {filteredEvents.map((event) => (

          <div className="event-card" key={event.id}>

            <div className="event-card-top">

              <div className="event-date-box">
                <CalendarDays size={18} />
                <strong>
                  {event.date.split(" ")[0]}
                </strong>
                <span>
                  {event.date.split(" ")[1]}
                </span>
              </div>

              <span
                className={`event-status ${event.status.toLowerCase()}`}
              >
                {event.status}
              </span>

            </div>

            <div className="event-card-content">

              <h3>{event.title}</h3>

              <div className="event-detail">
                <CalendarDays size={15} />
                <span>{event.time}</span>
              </div>

              <div className="event-detail">
                <MapPin size={15} />
                <span>{event.location}</span>
              </div>

              <div className="event-detail">
                <Users size={15} />
                <span>{event.attendees} participants</span>
              </div>

            </div>

            <div className="event-card-actions">

              <button title="View">
                <Eye size={16} />
                View
              </button>

              <button title="Edit">
                <Pencil size={16} />
                Edit
              </button>

              <button
                className="event-delete"
                title="Delete"
              >
                <Trash2 size={16} />
              </button>

            </div>

          </div>

        ))}

      </div>

      {filteredEvents.length === 0 && (
        <div className="no-results">
          No events found.
        </div>
      )}

    </div>
  );
}

export default Events;