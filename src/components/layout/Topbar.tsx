import { Bell, Settings } from 'lucide-react';

const Topbar = () => {
  return (
    <header className="h-16 bg-surface/50 backdrop-blur-md border-b border-white/5 fixed top-0 right-0 left-64 z-40 flex items-center justify-between px-8">
      <div className="flex items-center gap-4">
        <h2 className="text-lg font-medium text-white/80">Overview</h2>
      </div>

      <div className="flex items-center gap-4">
        <button className="p-2 text-text-secondary hover:text-white hover:bg-white/5 rounded-lg transition-colors relative">
          <Bell className="w-5 h-5" />
          <span className="absolute top-2 right-2 w-2 h-2 bg-alert rounded-full border border-surface" />
        </button>
        
        <button className="p-2 text-text-secondary hover:text-white hover:bg-white/5 rounded-lg transition-colors">
          <Settings className="w-5 h-5" />
        </button>

        <div className="h-8 w-[1px] bg-white/10 mx-2" />

        <div className="flex items-center gap-3 pl-2">
          <div className="text-right hidden sm:block">
            <div className="text-sm font-medium text-white">Admin User</div>
            <div className="text-xs text-text-secondary">Lead Engineer</div>
          </div>
          <div className="w-9 h-9 bg-gradient-to-br from-primary to-secondary rounded-lg flex items-center justify-center text-black font-bold">
            AU
          </div>
        </div>
      </div>
    </header>
  );
};

export default Topbar;
