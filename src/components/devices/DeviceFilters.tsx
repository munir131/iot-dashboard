import React from 'react';
import { Search, Filter } from 'lucide-react';
import { DeviceType, DeviceStatus } from '../../types';

interface DeviceFiltersProps {
  search: string;
  onSearchChange: (value: string) => void;
  typeFilter: DeviceType | 'All';
  onTypeFilterChange: (value: DeviceType | 'All') => void;
  statusFilter: DeviceStatus | 'All';
  onStatusFilterChange: (value: DeviceStatus | 'All') => void;
}

const DeviceFilters: React.FC<DeviceFiltersProps> = ({
  search,
  onSearchChange,
  typeFilter,
  onTypeFilterChange,
  statusFilter,
  onStatusFilterChange,
}) => {
  return (
    <div className="flex flex-col md:flex-row gap-4 mb-6">
      <div className="relative flex-1">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-secondary" />
        <input
          type="text"
          placeholder="Search devices..."
          value={search}
          onChange={(e) => onSearchChange(e.target.value)}
          className="w-full bg-surface border border-white/10 rounded-lg pl-10 pr-4 py-2 text-sm text-white placeholder-text-secondary focus:outline-none focus:border-primary/50 transition-colors"
        />
      </div>
      
      <div className="flex gap-4">
        <div className="relative">
          <select
            value={typeFilter}
            onChange={(e) => onTypeFilterChange(e.target.value as DeviceType | 'All')}
            className="appearance-none bg-surface border border-white/10 rounded-lg pl-4 pr-10 py-2 text-sm text-white focus:outline-none focus:border-primary/50 transition-colors cursor-pointer min-w-[140px]"
          >
            <option value="All">All Types</option>
            <option value="Zigbee">Zigbee</option>
            <option value="LoRa">LoRa</option>
            <option value="ESP32">ESP32</option>
            <option value="Bluetooth">Bluetooth</option>
          </select>
          <Filter className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-secondary pointer-events-none" />
        </div>

        <div className="relative">
          <select
            value={statusFilter}
            onChange={(e) => onStatusFilterChange(e.target.value as DeviceStatus | 'All')}
            className="appearance-none bg-surface border border-white/10 rounded-lg pl-4 pr-10 py-2 text-sm text-white focus:outline-none focus:border-primary/50 transition-colors cursor-pointer min-w-[140px]"
          >
            <option value="All">All Status</option>
            <option value="online">Online</option>
            <option value="offline">Offline</option>
            <option value="maintenance">Maintenance</option>
            <option value="error">Error</option>
          </select>
          <Filter className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-secondary pointer-events-none" />
        </div>
      </div>
    </div>
  );
};

export default DeviceFilters;
