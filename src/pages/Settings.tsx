import { memo, useState, useCallback } from 'react';
import './Settings.css';

interface SettingToggleProps {
  label: string;
  description: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
}

const SettingToggle = memo(function SettingToggle({
  label,
  description,
  checked,
  onChange,
}: SettingToggleProps) {
  return (
    <div className="setting-item">
      <div className="setting-info">
        <span className="setting-label">{label}</span>
        <span className="setting-description">{description}</span>
      </div>
      <button
        className={`toggle-btn ${checked ? 'active' : ''}`}
        onClick={() => onChange(!checked)}
        role="switch"
        aria-checked={checked}
      >
        <span className="toggle-thumb" />
      </button>
    </div>
  );
});

/**
 * Settings page - lazily loaded
 * Demonstrates lazy loading of less-frequently accessed pages
 */
function SettingsPage() {
  const [settings, setSettings] = useState({
    realTimeUpdates: true,
    animations: true,
    soundAlerts: false,
    compactView: false,
    darkMode: true,
    performanceMode: false,
  });

  const updateSetting = useCallback((key: keyof typeof settings, value: boolean) => {
    setSettings((prev) => ({ ...prev, [key]: value }));
  }, []);

  return (
    <div className="settings">
      <header className="settings-header">
        <h1>Settings</h1>
        <p>Configure your dashboard preferences</p>
      </header>

      <div className="settings-sections">
        <section className="settings-section">
          <h2>Display</h2>
          <div className="settings-list">
            <SettingToggle
              label="Dark Mode"
              description="Use dark theme for the interface"
              checked={settings.darkMode}
              onChange={(v) => updateSetting('darkMode', v)}
            />
            <SettingToggle
              label="Animations"
              description="Enable UI animations and transitions"
              checked={settings.animations}
              onChange={(v) => updateSetting('animations', v)}
            />
            <SettingToggle
              label="Compact View"
              description="Show more indicators in less space"
              checked={settings.compactView}
              onChange={(v) => updateSetting('compactView', v)}
            />
          </div>
        </section>

        <section className="settings-section">
          <h2>Data</h2>
          <div className="settings-list">
            <SettingToggle
              label="Real-time Updates"
              description="Automatically update indicator values"
              checked={settings.realTimeUpdates}
              onChange={(v) => updateSetting('realTimeUpdates', v)}
            />
            <SettingToggle
              label="Sound Alerts"
              description="Play sound on significant changes"
              checked={settings.soundAlerts}
              onChange={(v) => updateSetting('soundAlerts', v)}
            />
          </div>
        </section>

        <section className="settings-section">
          <h2>Performance</h2>
          <div className="settings-list">
            <SettingToggle
              label="Performance Mode"
              description="Reduce visual effects for better performance"
              checked={settings.performanceMode}
              onChange={(v) => updateSetting('performanceMode', v)}
            />
          </div>
          <div className="performance-info">
            <h3>Active Optimizations</h3>
            <ul>
              <li>✓ Virtual list rendering (only visible items)</li>
              <li>✓ Debounced search (300ms delay)</li>
              <li>✓ Memoized components (React.memo)</li>
              <li>✓ Code splitting (lazy route loading)</li>
              <li>✓ Gzip/Brotli compression</li>
              <li>✓ Tree shaking (unused code removal)</li>
            </ul>
          </div>
        </section>
      </div>
    </div>
  );
}

export default SettingsPage;
