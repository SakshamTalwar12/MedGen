import React, { useState } from 'react';
import '../styles/Settings.css'

const SettingsPage = () => {
  const [darkMode, setDarkMode] = useState(false);
  const [notifications, setNotifications] = useState({
    email: true,
    push: false,
    sms: true
  });
  const [profile, setProfile] = useState({
    name: 'Dr. Sarah Johnson',
    email: 'sarah.johnson@hospital.com',
    phone: '+1 (555) 123-4567'
  });
  const [privacy, setPrivacy] = useState({
    dataSharing: false,
    analytics: true,
    marketing: false
  });

  const handleNotificationChange = (type) => {
    setNotifications(prev => ({
      ...prev,
      [type]: !prev[type]
    }));
  };

  const handlePrivacyChange = (type) => {
    setPrivacy(prev => ({
      ...prev,
      [type]: !prev[type]
    }));
  };

  const handleProfileChange = (field, value) => {
    setProfile(prev => ({
      ...prev,
      [field]: value
    }));
  };

  return (
    <div className={`settings-page ${darkMode ? 'dark-mode' : ''}`}>
      <div className="container">
        <div className="settings-header">
          <span className="settings-icon">⚙️</span>
          <h1>Settings</h1>
        </div>

        <div className="settings-grid">
          {/* Profile Section */}
          <div className="settings-section">
            <div className="section-header">
              <span className="section-icon">👤</span>
              <h2>Profile Settings</h2>
            </div>
            <div className="settings-content">
              <div className="form-group">
                <label htmlFor="name">Full Name</label>
                <input
                  type="text"
                  id="name"
                  value={profile.name}
                  onChange={(e) => handleProfileChange('name', e.target.value)}
                />
              </div>
              <div className="form-group">
                <label htmlFor="email">Email Address</label>
                <input
                  type="email"
                  id="email"
                  value={profile.email}
                  onChange={(e) => handleProfileChange('email', e.target.value)}
                />
              </div>
              <div className="form-group">
                <label htmlFor="phone">Phone Number</label>
                <input
                  type="tel"
                  id="phone"
                  value={profile.phone}
                  onChange={(e) => handleProfileChange('phone', e.target.value)}
                />
              </div>
              <button className="cta-primary">Update Profile</button>
            </div>
          </div>

          {/* Appearance Section */}
          <div className="settings-section">
            <div className="section-header">
              <span className="section-icon">{darkMode ? '🌙' : '☀️'}</span>
              <h2>Appearance</h2>
            </div>
            <div className="settings-content">
              <div className="toggle-group">
                <div className="toggle-item">
                  <span>Dark Mode</span>
                  <label className="toggle-switch">
                    <input
                      type="checkbox"
                      checked={darkMode}
                      onChange={() => setDarkMode(!darkMode)}
                    />
                    <span className="slider"></span>
                  </label>
                </div>
              </div>
              <div className="form-group">
                <label htmlFor="language">Language</label>
                <select id="language">
                  <option value="en">English</option>
                  <option value="es">Spanish</option>
                  <option value="fr">French</option>
                  <option value="de">German</option>
                </select>
              </div>
              <div className="form-group">
                <label htmlFor="timezone">Timezone</label>
                <select id="timezone">
                  <option value="utc">UTC</option>
                  <option value="est">Eastern Time</option>
                  <option value="pst">Pacific Time</option>
                  <option value="cst">Central Time</option>
                </select>
              </div>
            </div>
          </div>

          {/* Notifications Section */}
          <div className="settings-section">
            <div className="section-header">
              <span className="section-icon">🔔</span>
              <h2>Notifications</h2>
            </div>
            <div className="settings-content">
              <div className="toggle-group">
                <div className="toggle-item">
                  <span>Email Notifications</span>
                  <label className="toggle-switch">
                    <input
                      type="checkbox"
                      checked={notifications.email}
                      onChange={() => handleNotificationChange('email')}
                    />
                    <span className="slider"></span>
                  </label>
                </div>
                <div className="toggle-item">
                  <span>Push Notifications</span>
                  <label className="toggle-switch">
                    <input
                      type="checkbox"
                      checked={notifications.push}
                      onChange={() => handleNotificationChange('push')}
                    />
                    <span className="slider"></span>
                  </label>
                </div>
                <div className="toggle-item">
                  <span>SMS Notifications</span>
                  <label className="toggle-switch">
                    <input
                      type="checkbox"
                      checked={notifications.sms}
                      onChange={() => handleNotificationChange('sms')}
                    />
                    <span className="slider"></span>
                  </label>
                </div>
              </div>
            </div>
          </div>

          {/* Privacy Section */}
          <div className="settings-section">
            <div className="section-header">
              <span className="section-icon">🛡️</span>
              <h2>Privacy & Security</h2>
            </div>
            <div className="settings-content">
              <div className="toggle-group">
                <div className="toggle-item">
                  <span>Data Sharing</span>
                  <label className="toggle-switch">
                    <input
                      type="checkbox"
                      checked={privacy.dataSharing}
                      onChange={() => handlePrivacyChange('dataSharing')}
                    />
                    <span className="slider"></span>
                  </label>
                </div>
                <div className="toggle-item">
                  <span>Analytics</span>
                  <label className="toggle-switch">
                    <input
                      type="checkbox"
                      checked={privacy.analytics}
                      onChange={() => handlePrivacyChange('analytics')}
                    />
                    <span className="slider"></span>
                  </label>
                </div>
                <div className="toggle-item">
                  <span>Marketing Communications</span>
                  <label className="toggle-switch">
                    <input
                      type="checkbox"
                      checked={privacy.marketing}
                      onChange={() => handlePrivacyChange('marketing')}
                    />
                    <span className="slider"></span>
                  </label>
                </div>
              </div>
              <button className="cta-secondary">Change Password</button>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="settings-actions">
          <button className="cta-primary cta-large">Save All Changes</button>
          <button className="cta-secondary">Reset to Defaults</button>
        </div>
      </div>
    </div>
  );
};

export default SettingsPage;