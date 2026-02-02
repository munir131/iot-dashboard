import { NavLink } from 'react-router-dom';
import { LayoutDashboard, Cpu, Activity, Settings } from 'lucide-react';
import clsx from 'clsx';

const Sidebar = () => {
  const navItems = [
    { icon: LayoutDashboard, label: 'Dashboard', path: '/' },
    { icon: Cpu, label: 'Devices', path: '/devices' },
    { icon: Settings, label: 'Settings', path: '/settings' },
  ];

  return (
    <aside className="w-64 h-screen bg-surface border-r border-white/5 fixed left-0 top-0 flex flex-col z-50">
      <div className="p-6 flex items-center gap-3 border-b border-white/5">
        <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center shadow-[0_0_15px_rgba(0,255,148,0.3)]">
          <Activity className="w-5 h-5 text-black" />
        </div>
        <span className="text-xl font-bold tracking-wider text-white">NEXUS</span>
      </div>

      <nav className="flex-1 p-4 space-y-2">
        {navItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              clsx(
                'flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-300 group',
                isActive
                  ? 'bg-primary/10 text-primary border border-primary/20 shadow-[0_0_10px_rgba(0,255,148,0.1)]'
                  : 'text-text-secondary hover:bg-white/5 hover:text-white'
              )
            }
          >
            <item.icon className="w-5 h-5" />
            <span className="font-medium">{item.label}</span>
          </NavLink>
        ))}
      </nav>

      <div className="p-4 border-t border-white/5">
        <div className="bg-surface-hover rounded-lg p-4 border border-white/5">
          <div className="text-xs text-text-secondary mb-1">System Status</div>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
            <span className="text-sm font-medium text-white">Operational</span>
          </div>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
