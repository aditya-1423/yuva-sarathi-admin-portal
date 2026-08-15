import {
  Search,
  Upload,
  Image as ImageIcon,
  Trash2,
  Eye,
  Filter,
  Plus,
} from "lucide-react";

import { useState } from "react";

const galleryImages = [
  {
    id: 1,
    title: "Blood Donation Camp",
    category: "Health",
    date: "14 May 2025",
    image:
      "https://images.unsplash.com/photo-1615461066841-6116e61058f4?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: 2,
    title: "Tree Plantation Drive",
    category: "Environment",
    date: "10 May 2025",
    image:
      "https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: 3,
    title: "Education Awareness",
    category: "Education",
    date: "08 May 2025",
    image:
      "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: 4,
    title: "Community Meeting",
    category: "Events",
    date: "06 May 2025",
    image:
      "https://images.unsplash.com/photo-1517457373958-b7bdd4587205?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: 5,
    title: "Cleanliness Campaign",
    category: "Social Work",
    date: "04 May 2025",
    image:
      "https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: 6,
    title: "Women Empowerment",
    category: "Social Work",
    date: "02 May 2025",
    image:
      "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: 7,
    title: "Health Awareness Camp",
    category: "Health",
    date: "30 Apr 2025",
    image:
      "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: 8,
    title: "Youth Volunteer Meet",
    category: "Events",
    date: "28 Apr 2025",
    image:
      "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=600&q=80",
  },
];

function Gallery() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  const filteredImages = galleryImages.filter((item) => {
    const matchesSearch = item.title
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesCategory =
      category === "All" || item.category === category;

    return matchesSearch && matchesCategory;
  });

  return (
    <div className="gallery-page">

      {/* Header */}
      <div className="page-heading">
        <div>
          <h1>Gallery Management</h1>
          <p>
            Manage photos and memories of Yuva Sarthi activities.
          </p>
        </div>

        <button className="primary-btn">
          <Upload size={18} />
          Upload Images
        </button>
      </div>

      {/* Gallery Stats */}
      <div className="gallery-stats">

        <div className="gallery-stat-card">
          <div className="gallery-stat-icon purple">
            <ImageIcon size={22} />
          </div>

          <div>
            <span>Total Images</span>
            <strong>1,048</strong>
            <small>↑ 23 this month</small>
          </div>
        </div>

        <div className="gallery-stat-card">
          <div className="gallery-stat-icon green">
            <ImageIcon size={22} />
          </div>

          <div>
            <span>Health</span>
            <strong>248</strong>
            <small>Gallery images</small>
          </div>
        </div>

        <div className="gallery-stat-card">
          <div className="gallery-stat-icon blue">
            <ImageIcon size={22} />
          </div>

          <div>
            <span>Education</span>
            <strong>186</strong>
            <small>Gallery images</small>
          </div>
        </div>

        <div className="gallery-stat-card">
          <div className="gallery-stat-icon orange">
            <ImageIcon size={22} />
          </div>

          <div>
            <span>Events</span>
            <strong>312</strong>
            <small>Gallery images</small>
          </div>
        </div>

      </div>

      {/* Toolbar */}
      <div className="gallery-toolbar">

        <div className="gallery-search">
          <Search size={18} />

          <input
            type="text"
            placeholder="Search gallery..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <div className="gallery-filter">
          <Filter size={16} />

          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            <option value="All">All Categories</option>
            <option value="Health">Health</option>
            <option value="Education">Education</option>
            <option value="Environment">Environment</option>
            <option value="Events">Events</option>
            <option value="Social Work">Social Work</option>
          </select>
        </div>

        <button className="create-album">
          <Plus size={17} />
          New Album
        </button>

      </div>

      {/* Gallery Grid */}
      <div className="gallery-grid">

        {filteredImages.map((item) => (

          <div className="gallery-item" key={item.id}>

            <div className="gallery-image-wrapper">

              <img
                src={item.image}
                alt={item.title}
              />

              <div className="gallery-overlay">

                <button title="View">
                  <Eye size={18} />
                </button>

                <button title="Delete">
                  <Trash2 size={18} />
                </button>

              </div>

            </div>

            <div className="gallery-info">

              <div>
                <h3>{item.title}</h3>
                <span>{item.date}</span>
              </div>

              <span className="gallery-category">
                {item.category}
              </span>

            </div>

          </div>

        ))}

      </div>

      {filteredImages.length === 0 && (
        <div className="gallery-empty">
          <ImageIcon size={40} />
          <h3>No images found</h3>
          <p>Try another search or category.</p>
        </div>
      )}

      {/* Footer */}
      <div className="gallery-footer">
        <span>
          Showing {filteredImages.length} images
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
  );
}

export default Gallery;