import { useState, useMemo } from 'react';
import { useData } from '../context/DataContext';
import DeviceTable from '../components/devices/DeviceTable';
import DeviceFilters from '../components/devices/DeviceFilters';
import { DeviceType, DeviceStatus } from '../types';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const Devices = () => {
  const { devices } = useData();
  const [search, setSearch] = useState('');
  const [typeFilter, setTypeFilter] = useState<DeviceType | 'All'>('All');
  const [statusFilter, setStatusFilter] = useState<DeviceStatus | 'All'>('All');
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  const filteredDevices = useMemo(() => {
    return devices.filter(device => {
      const matchesSearch = device.name.toLowerCase().includes(search.toLowerCase()) || 
                          device.ip.includes(search) ||
                          device.location.toLowerCase().includes(search.toLowerCase());
      const matchesType = typeFilter === 'All' || device.type === typeFilter;
      const matchesStatus = statusFilter === 'All' || device.status === statusFilter;
      
      return matchesSearch && matchesType && matchesStatus;
    });
  }, [devices, search, typeFilter, statusFilter]);

  const totalPages = Math.ceil(filteredDevices.length / itemsPerPage);
  const paginatedDevices = filteredDevices.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-white mb-2">Device Management</h1>
        <p className="text-text-secondary">Monitor and configure connected IoT nodes</p>
      </div>

      <DeviceFilters
        search={search}
        onSearchChange={setSearch}
        typeFilter={typeFilter}
        onTypeFilterChange={setTypeFilter}
        statusFilter={statusFilter}
        onStatusFilterChange={setStatusFilter}
      />

      <DeviceTable devices={paginatedDevices} />

      <div className="mt-6 flex items-center justify-between">
        <div className="text-sm text-text-secondary">
          Showing <span className="text-white font-medium">{paginatedDevices.length}</span> of <span className="text-white font-medium">{filteredDevices.length}</span> devices
        </div>
        
        <div className="flex items-center gap-2">
          <button
            onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
            disabled={currentPage === 1}
            className="p-2 rounded-lg bg-surface border border-white/10 text-text-secondary hover:text-white hover:bg-white/5 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          
          <div className="flex items-center gap-1">
            {Array.from({ length: totalPages }, (_, i) => i + 1).map(page => (
              <button
                key={page}
                onClick={() => setCurrentPage(page)}
                className={`w-8 h-8 rounded-lg text-sm font-medium transition-colors ${
                  currentPage === page
                    ? 'bg-primary text-black'
                    : 'text-text-secondary hover:bg-white/5 hover:text-white'
                }`}
              >
                {page}
              </button>
            ))}
          </div>

          <button
            onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
            disabled={currentPage === totalPages}
            className="p-2 rounded-lg bg-surface border border-white/10 text-text-secondary hover:text-white hover:bg-white/5 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default Devices;
