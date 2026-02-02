import React from 'react';
import { useNavigate } from 'react-router-dom';
import { format } from 'date-fns';
import { MapPin } from 'lucide-react';
import { Device } from '../../types';
import Badge from '../common/Badge';
import Card from '../common/Card';

interface DeviceTableProps {
  devices: Device[];
}

const DeviceTable: React.FC<DeviceTableProps> = ({ devices }) => {
  const navigate = useNavigate();

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'online': return 'bg-primary';
      case 'offline': return 'bg-text-secondary';
      case 'error': return 'bg-alert';
      case 'maintenance': return 'bg-orange-400';
      default: return 'bg-gray-500';
    }
  };

  const getBatteryColor = (level: number) => {
    if (level > 50) return 'text-primary';
    if (level > 20) return 'text-orange-400';
    return 'text-alert';
  };

  return (
    <Card className="overflow-hidden p-0">
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-white/5 bg-surface-hover/50">
              <th className="p-4 text-xs font-medium text-text-secondary uppercase tracking-wider">Status</th>
              <th className="p-4 text-xs font-medium text-text-secondary uppercase tracking-wider">Device Name</th>
              <th className="p-4 text-xs font-medium text-text-secondary uppercase tracking-wider">Type</th>
              <th className="p-4 text-xs font-medium text-text-secondary uppercase tracking-wider">Location</th>
              <th className="p-4 text-xs font-medium text-text-secondary uppercase tracking-wider">Battery</th>
              <th className="p-4 text-xs font-medium text-text-secondary uppercase tracking-wider">Last Seen</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/5">
            {devices.map((device) => (
              <tr 
                key={device.id} 
                onClick={() => navigate(`/devices/${device.id}`)}
                className="group hover:bg-white/5 transition-colors cursor-pointer"
              >
                <td className="p-4">
                  <div className="flex items-center gap-2">
                    <span className={`w-2 h-2 rounded-full ${getStatusColor(device.status)} shadow-[0_0_8px_currentColor]`} />
                    <span className="text-sm capitalize text-white/80">{device.status}</span>
                  </div>
                </td>
                <td className="p-4">
                  <div>
                    <div className="font-medium text-white">{device.name}</div>
                    <div className="text-xs text-text-secondary font-mono">{device.ip}</div>
                  </div>
                </td>
                <td className="p-4">
                  <Badge variant="info">{device.type}</Badge>
                </td>
                <td className="p-4">
                  <div className="flex items-center gap-2 text-sm text-text-secondary">
                    <MapPin className="w-3 h-3" />
                    {device.location}
                  </div>
                </td>
                <td className="p-4">
                  <div className="flex items-center gap-2">
                    <div className={`w-8 h-4 border border-white/20 rounded-sm relative p-0.5 ${getBatteryColor(device.battery)}`}>
                      <div 
                        className="h-full bg-current rounded-[1px] transition-all duration-500" 
                        style={{ width: `${device.battery}%` }}
                      />
                    </div>
                    <span className="text-xs font-mono text-text-secondary">{device.battery}%</span>
                  </div>
                </td>
                <td className="p-4 text-sm text-text-secondary font-mono">
                  {format(new Date(device.lastSeen), 'MMM dd, HH:mm:ss')}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Card>
  );
};

export default DeviceTable;
