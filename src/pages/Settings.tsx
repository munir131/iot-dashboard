import { useData } from '../context/DataContext';
import Card from '../components/common/Card';
import Badge from '../components/common/Badge';
import { User, Settings as SettingsIcon, Play, Pause, Trash2, Bell, Moon, Activity } from 'lucide-react';
import clsx from 'clsx';

const Settings = () => {
  const { 
    updateInterval, 
    setUpdateInterval, 
    isPaused, 
    toggleSimulation, 
    clearHistory 
  } = useData();

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <h1 className="text-2xl font-bold text-white mb-8">Settings</h1>

      <Card>
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 bg-surface-hover rounded-full flex items-center justify-center border border-white/10">
            <User className="w-8 h-8 text-primary" />
          </div>
          <div>
            <h2 className="text-lg font-semibold text-white">Admin User</h2>
            <div className="flex items-center gap-2 mt-1">
              <span className="text-text-secondary">Super Admin</span>
              <Badge variant="success">Active</Badge>
            </div>
          </div>
        </div>
      </Card>

      <Card>
        <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
          <SettingsIcon className="w-5 h-5 text-primary" />
          App Preferences
        </h3>
        <div className="space-y-4">
          <div className="flex items-center justify-between p-4 bg-surface-hover rounded-lg border border-white/5">
            <div className="flex items-center gap-3">
              <Moon className="w-5 h-5 text-text-secondary" />
              <div>
                <div className="text-white font-medium">Dark Mode</div>
                <div className="text-sm text-text-secondary">Toggle application theme</div>
              </div>
            </div>
            <div className="relative inline-flex h-6 w-11 items-center rounded-full bg-primary transition-colors cursor-pointer">
              <span className="translate-x-6 inline-block h-4 w-4 transform rounded-full bg-white transition" />
            </div>
          </div>

          <div className="flex items-center justify-between p-4 bg-surface-hover rounded-lg border border-white/5">
            <div className="flex items-center gap-3">
              <Bell className="w-5 h-5 text-text-secondary" />
              <div>
                <div className="text-white font-medium">Notifications</div>
                <div className="text-sm text-text-secondary">Enable visual alerts</div>
              </div>
            </div>
            <div className="relative inline-flex h-6 w-11 items-center rounded-full bg-primary transition-colors cursor-pointer">
              <span className="translate-x-6 inline-block h-4 w-4 transform rounded-full bg-white transition" />
            </div>
          </div>
        </div>
      </Card>

      <Card className="border-primary/20 shadow-[0_0_20px_rgba(0,255,148,0.05)]">
        <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
          <Activity className="w-5 h-5 text-primary" />
          Simulation Control
        </h3>
        
        <div className="space-y-6">
          <div>
            <div className="flex justify-between mb-2">
              <label className="text-sm font-medium text-text-secondary">Update Speed</label>
              <span className="text-sm font-mono text-primary">{updateInterval}ms</span>
            </div>
            <input
              type="range"
              min="500"
              max="10000"
              step="500"
              value={updateInterval}
              onChange={(e) => setUpdateInterval(Number(e.target.value))}
              className="w-full h-2 bg-surface-hover rounded-lg appearance-none cursor-pointer accent-primary"
            />
            <div className="flex justify-between mt-1 text-xs text-text-secondary">
              <span>Fast (500ms)</span>
              <span>Slow (10000ms)</span>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <button
              onClick={() => toggleSimulation(!isPaused)}
              className={clsx(
                "flex-1 flex items-center justify-center gap-2 py-3 rounded-lg font-medium transition-all duration-300",
                isPaused 
                  ? "bg-primary text-black hover:bg-primary-hover shadow-[0_0_15px_rgba(0,255,148,0.3)]"
                  : "bg-surface-hover text-white hover:bg-white/10 border border-white/10"
              )}
            >
              {isPaused ? (
                <>
                  <Play className="w-5 h-5" /> Resume Simulation
                </>
              ) : (
                <>
                  <Pause className="w-5 h-5" /> Pause Simulation
                </>
              )}
            </button>

            <button
              onClick={clearHistory}
              className="flex-1 flex items-center justify-center gap-2 py-3 rounded-lg font-medium bg-alert/10 text-alert border border-alert/20 hover:bg-alert/20 transition-all duration-300"
            >
              <Trash2 className="w-5 h-5" />
              Clear History
            </button>
          </div>
        </div>
      </Card>

      <div className="text-center text-text-secondary text-sm">
        <p>Nexus Dashboard v1.0.0</p>
        <p className="mt-1">© 2024 Neo-Industrial Systems</p>
      </div>
    </div>
  );
};

export default Settings;
