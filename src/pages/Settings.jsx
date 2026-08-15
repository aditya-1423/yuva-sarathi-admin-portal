import {
  Settings as SettingsIcon,
  Building2,
  User,
  Bell,
  Shield,
  Save,
  Mail,
  Phone,
  MapPin,
  Globe,
} from "lucide-react";

import { useState } from "react";

function Settings() {
  const [activeTab, setActiveTab] = useState("organization");

  const [organization, setOrganization] = useState({
    name: "युवा सारथी सेवा संस्था छत्तीसगढ़",
    email: "info@yuvsarathi.org",
    phone: "+91 98765 43210",
    website: "www.yuvasarathi.org",
    location: "कवर्धा, छत्तीसगढ़",
    description:
      "शिक्षा, स्वास्थ्य, स्वच्छता, पर्यावरण संरक्षण और सामाजिक समानता के लिए कार्यरत संस्था।",
  });

  const [notifications, setNotifications] = useState({
    applications: true,
    donations: true,
    enquiries: true,
    events: false,
  });

  const handleOrganizationChange = (e) => {
    setOrganization({
      ...organization,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <div className="settings-page">

      {/* Header */}
      <div className="page-heading">
        <div>
          <h1>Settings</h1>
          <p>
            Manage organization and admin portal settings.
          </p>
        </div>

        <button className="primary-btn">
          <Save size={17} />
          Save Changes
        </button>
      </div>

      <div className="settings-layout">

        {/* Sidebar */}
        <div className="settings-menu">

          <button
            className={
              activeTab === "organization"
                ? "settings-menu-item active"
                : "settings-menu-item"
            }
            onClick={() => setActiveTab("organization")}
          >
            <Building2 size={18} />
            <div>
              <strong>Organization</strong>
              <span>Basic organization details</span>
            </div>
          </button>

          <button
            className={
              activeTab === "profile"
                ? "settings-menu-item active"
                : "settings-menu-item"
            }
            onClick={() => setActiveTab("profile")}
          >
            <User size={18} />
            <div>
              <strong>Admin Profile</strong>
              <span>Your account information</span>
            </div>
          </button>

          <button
            className={
              activeTab === "notifications"
                ? "settings-menu-item active"
                : "settings-menu-item"
            }
            onClick={() => setActiveTab("notifications")}
          >
            <Bell size={18} />
            <div>
              <strong>Notifications</strong>
              <span>Manage notifications</span>
            </div>
          </button>

          <button
            className={
              activeTab === "security"
                ? "settings-menu-item active"
                : "settings-menu-item"
            }
            onClick={() => setActiveTab("security")}
          >
            <Shield size={18} />
            <div>
              <strong>Security</strong>
              <span>Password and security</span>
            </div>
          </button>

        </div>

        {/* Content */}
        <div className="settings-content">

          {/* Organization */}
          {activeTab === "organization" && (
            <div className="settings-section">

              <div className="settings-section-header">
                <div>
                  <h2>Organization Information</h2>
                  <p>
                    Update your NGO's public information.
                  </p>
                </div>

                <div className="organization-logo">
                  YS
                </div>
              </div>

              <div className="settings-form-grid">

                <div className="form-group full">
                  <label>Organization Name</label>

                  <div className="input-with-icon">
                    <Building2 size={17} />

                    <input
                      name="name"
                      value={organization.name}
                      onChange={handleOrganizationChange}
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label>Email Address</label>

                  <div className="input-with-icon">
                    <Mail size={17} />

                    <input
                      name="email"
                      value={organization.email}
                      onChange={handleOrganizationChange}
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label>Phone Number</label>

                  <div className="input-with-icon">
                    <Phone size={17} />

                    <input
                      name="phone"
                      value={organization.phone}
                      onChange={handleOrganizationChange}
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label>Website</label>

                  <div className="input-with-icon">
                    <Globe size={17} />

                    <input
                      name="website"
                      value={organization.website}
                      onChange={handleOrganizationChange}
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label>Location</label>

                  <div className="input-with-icon">
                    <MapPin size={17} />

                    <input
                      name="location"
                      value={organization.location}
                      onChange={handleOrganizationChange}
                    />
                  </div>
                </div>

                <div className="form-group full">
                  <label>Organization Description</label>

                  <textarea
                    name="description"
                    value={organization.description}
                    onChange={handleOrganizationChange}
                    rows="5"
                  />
                </div>

              </div>

              <div className="settings-bottom-actions">
                <button className="secondary-btn">
                  Cancel
                </button>

                <button className="primary-btn">
                  <Save size={16} />
                  Save Changes
                </button>
              </div>

            </div>
          )}

          {/* Admin Profile */}
          {activeTab === "profile" && (
            <div className="settings-section">

              <div className="settings-section-header">
                <div>
                  <h2>Admin Profile</h2>
                  <p>
                    Manage your administrator account information.
                  </p>
                </div>
              </div>

              <div className="profile-header">

                <div className="large-admin-avatar">
                  A
                </div>

                <div>
                  <h3>Aditya Verma</h3>
                  <p>Super Administrator</p>

                  <button className="change-photo">
                    Change Photo
                  </button>
                </div>

              </div>

              <div className="settings-form-grid">

                <div className="form-group">
                  <label>Full Name</label>

                  <input
                    value="Aditya Verma"
                    readOnly
                  />
                </div>

                <div className="form-group">
                  <label>Email Address</label>

                  <input
                    value="adityaverma1325@gmail.com"
                    readOnly
                  />
                </div>

                <div className="form-group">
                  <label>Role</label>

                  <input
                    value="Super Admin"
                    readOnly
                  />
                </div>

                <div className="form-group">
                  <label>Account Status</label>

                  <div className="account-status">
                    <span></span>
                    Active
                  </div>
                </div>

              </div>

            </div>
          )}

          {/* Notifications */}
          {activeTab === "notifications" && (
            <div className="settings-section">

              <div className="settings-section-header">
                <div>
                  <h2>Notification Settings</h2>
                  <p>
                    Choose which activities should send notifications.
                  </p>
                </div>
              </div>

              <div className="notification-list">

                <div className="notification-row">
                  <div>
                    <strong>New Membership Applications</strong>
                    <span>
                      Get notified whenever someone applies for membership.
                    </span>
                  </div>

                  <label className="switch">
                    <input
                      type="checkbox"
                      checked={notifications.applications}
                      onChange={() =>
                        setNotifications({
                          ...notifications,
                          applications:
                            !notifications.applications,
                        })
                      }
                    />
                    <span></span>
                  </label>
                </div>

                <div className="notification-row">
                  <div>
                    <strong>New Donations</strong>
                    <span>
                      Receive notifications for new donation submissions.
                    </span>
                  </div>

                  <label className="switch">
                    <input
                      type="checkbox"
                      checked={notifications.donations}
                      onChange={() =>
                        setNotifications({
                          ...notifications,
                          donations:
                            !notifications.donations,
                        })
                      }
                    />
                    <span></span>
                  </label>
                </div>

                <div className="notification-row">
                  <div>
                    <strong>New Enquiries</strong>
                    <span>
                      Get notified about contact form enquiries.
                    </span>
                  </div>

                  <label className="switch">
                    <input
                      type="checkbox"
                      checked={notifications.enquiries}
                      onChange={() =>
                        setNotifications({
                          ...notifications,
                          enquiries:
                            !notifications.enquiries,
                        })
                      }
                    />
                    <span></span>
                  </label>
                </div>

                <div className="notification-row">
                  <div>
                    <strong>Event Updates</strong>
                    <span>
                      Receive reminders and event notifications.
                    </span>
                  </div>

                  <label className="switch">
                    <input
                      type="checkbox"
                      checked={notifications.events}
                      onChange={() =>
                        setNotifications({
                          ...notifications,
                          events:
                            !notifications.events,
                        })
                      }
                    />
                    <span></span>
                  </label>
                </div>

              </div>

            </div>
          )}

          {/* Security */}
          {activeTab === "security" && (
            <div className="settings-section">

              <div className="settings-section-header">
                <div>
                  <h2>Security</h2>
                  <p>
                    Manage your admin account security.
                  </p>
                </div>
              </div>

              <div className="security-box">

                <Shield size={25} />

                <div>
                  <h3>Administrator Account</h3>

                  <p>
                    Your account is protected with administrator
                    authentication.
                  </p>

                  <span className="security-status">
                    ● Secure
                  </span>
                </div>

              </div>

              <div className="password-section">

                <h3>Change Password</h3>

                <div className="settings-form-grid">

                  <div className="form-group full">
                    <label>Current Password</label>
                    <input
                      type="password"
                      placeholder="Enter current password"
                    />
                  </div>

                  <div className="form-group">
                    <label>New Password</label>
                    <input
                      type="password"
                      placeholder="Enter new password"
                    />
                  </div>

                  <div className="form-group">
                    <label>Confirm Password</label>
                    <input
                      type="password"
                      placeholder="Confirm new password"
                    />
                  </div>

                </div>

                <button className="primary-btn">
                  <Shield size={16} />
                  Update Password
                </button>

              </div>

            </div>
          )}

        </div>

      </div>

    </div>
  );
}

export default Settings;