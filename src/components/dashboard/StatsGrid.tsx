import { Wifi, Activity, AlertTriangle, Zap } from 'lucide-react';
import { useData } from '../../context/DataContext';
import Card from '../common/Card';

const StatsGrid = () => {
  const { stats } = useData();

  const statItems = [
    {
      label: 'Active Devices',
      value: stats.activeDevices,
      icon: Wifi,
      color: 'text-primary',
      bg: 'bg-primary/10',
      trend: '+2.5%',
      trendUp: true
    },
    {
      label: 'Online Status',
      value: `${stats.onlinePercentage}%`,
      icon: Activity,
      color: 'text-blue-400',
      bg: 'bg-blue-400/10',
      trend: '+1.2%',
      trendUp: true
    },
    {
      label: 'System Alerts',
      value: stats.totalAlerts,
      icon: AlertTriangle,
      color: 'text-alert',
      bg: 'bg-alert/10',
      trend: '-5%',
      trendUp: false
    },
    {
      label: 'Network Traffic',
      value: `${(stats.traffic / 1000).toFixed(1)}k`,
      icon: Zap,
      color: 'text-secondary',
      bg: 'bg-secondary/10',
      trend: '+12%',
      trendUp: true
    }
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
      {statItems.map((item, index) => (
        <Card key={index} className="group hover:border-white/10 transition-all duration-300 hover:-translate-y-1">
          <div className="flex items-start justify-between mb-4">
            <div className={`p-3 rounded-lg ${item.bg} ${item.color} group-hover:scale-110 transition-transform duration-300`}>
              <item.icon className="w-6 h-6" />
            </div>
            <div className={`text-xs font-medium px-2 py-1 rounded-full ${item.trendUp ? 'text-primary bg-primary/10' : 'text-alert bg-alert/10'}`}>
              {item.trend}
            </div>
          </div>
          <div>
            <div className="text-text-secondary text-sm font-medium mb-1">{item.label}</div>
            <div className="text-3xl font-bold font-mono tracking-tight">{item.value}</div>
          </div>
        </Card>
      ))}
    </div>
  );
};

export default StatsGrid;
