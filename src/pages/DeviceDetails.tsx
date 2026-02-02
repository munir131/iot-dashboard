import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { 
  ArrowLeft, 
  Activity, 
  Battery, 
  Wifi, 
  MapPin, 
  Clock, 
  Server, 
  RefreshCw, 
  Download,
  Cpu
} from 'lucide-react';
import { Device, Metric, TimeRange } from '../types';
import { mockDataManager } from '../services/MockDataManager';
import Card from '../components/common/Card';
import Badge from '../components/common/Badge';
import { Line } from 'react-chartjs-2';
import { format } from 'date-fns';
import clsx from 'clsx';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Filler,
  Legend,
  TimeScale
} from 'chart.js';
import 'chartjs-adapter-date-fns';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Filler,
  Legend,
  TimeScale
);

const DeviceDetails = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [device, setDevice] = useState<Device | undefined>();
  const [history, setHistory] = useState<Metric[]>([]);
  const [timeRange, setTimeRange] = useState<TimeRange>('24h');

  useEffect(() => {
    if (id) {
      const d = mockDataManager.getDeviceById(id);
      setDevice(d);
      if (d) {
        setHistory(mockDataManager.getDeviceHistory(id, timeRange));
      }
    }
  }, [id, timeRange]);

  if (!device) {
    return (
      <div className="flex items-center justify-center h-full text-text-secondary">
        Device not found
      </div>
    );
  }

  const chartData = {
    datasets: [
      {
        label: 'Signal Strength',
        data: history.map(h => ({ x: h.timestamp, y: h.value })),
        fill: true,
        borderColor: '#10B981',
        backgroundColor: (context: any) => {
          const ctx = context.chart.ctx;
          const gradient = ctx.createLinearGradient(0, 0, 0, 300);
          gradient.addColorStop(0, 'rgba(16, 185, 129, 0.5)');
          gradient.addColorStop(1, 'rgba(16, 185, 129, 0)');
          return gradient;
        },
        tension: 0.4,
        pointRadius: 0,
        pointHoverRadius: 4,
        borderWidth: 2,
      },
    ],
  };

  const chartOptions: any = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
      tooltip: {
        mode: 'index',
        intersect: false,
        backgroundColor: '#151921',
        titleColor: '#fff',
        bodyColor: '#94A3B8',
        borderColor: 'rgba(255,255,255,0.1)',
        borderWidth: 1,
        padding: 10,
        displayColors: false,
      },
    },
    scales: {
      x: {
        type: 'time',
        time: {
          unit: timeRange === '24h' ? 'hour' : 'day',
          displayFormats: { hour: 'HH:mm', day: 'MMM dd' },
        },
        grid: { display: false },
        ticks: {
          color: '#94A3B8',
          font: { family: 'JetBrains Mono', size: 10 },
          maxTicksLimit: 8,
        },
      },
      y: {
        grid: { color: 'rgba(255, 255, 255, 0.05)', drawBorder: false },
        ticks: {
          color: '#94A3B8',
          font: { family: 'JetBrains Mono', size: 10 },
        },
      },
    },
    interaction: {
      mode: 'nearest',
      axis: 'x',
      intersect: false,
    },
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <button 
            onClick={() => navigate('/devices')}
            className="p-2 rounded-lg hover:bg-white/5 text-text-secondary hover:text-white transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div>
            <h1 className="text-2xl font-bold text-white flex items-center gap-3">
              {device.name}
              <Badge variant={
                device.status === 'online' ? 'success' : 
                device.status === 'error' ? 'error' : 
                device.status === 'maintenance' ? 'warning' : 'default'
              }>
                {device.status}
              </Badge>
            </h1>
            <div className="flex items-center gap-4 text-sm text-text-secondary mt-1 font-mono">
              <span>ID: {device.id}</span>
              <span className="flex items-center gap-1">
                <Clock className="w-3 h-3" />
                Last seen: {format(new Date(device.lastSeen), 'MMM dd, HH:mm:ss')}
              </span>
            </div>
          </div>
        </div>
        <div className="flex gap-2">
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-1 space-y-6">
          <h2 className="text-lg font-bold text-white flex items-center gap-2">
            <Server className="w-5 h-5 text-primary" />
            Device Information
          </h2>
          
          <div className="space-y-4">
            <div className="flex items-center justify-between p-3 rounded-lg bg-white/5 border border-white/5">
              <div className="flex items-center gap-3">
                <Cpu className="w-4 h-4 text-text-secondary" />
                <span className="text-sm text-text-secondary">Manufacturer</span>
              </div>
              <span className="text-sm font-medium text-white">{device.manufacturer}</span>
            </div>

            <div className="flex items-center justify-between p-3 rounded-lg bg-white/5 border border-white/5">
              <div className="flex items-center gap-3">
                <Activity className="w-4 h-4 text-text-secondary" />
                <span className="text-sm text-text-secondary">Type</span>
              </div>
              <span className="text-sm font-medium text-white">{device.type}</span>
            </div>

            <div className="flex items-center justify-between p-3 rounded-lg bg-white/5 border border-white/5">
              <div className="flex items-center gap-3">
                <Wifi className="w-4 h-4 text-text-secondary" />
                <span className="text-sm text-text-secondary">IP Address</span>
              </div>
              <span className="text-sm font-mono text-white">{device.ip}</span>
            </div>

            <div className="flex items-center justify-between p-3 rounded-lg bg-white/5 border border-white/5">
              <div className="flex items-center gap-3">
                <MapPin className="w-4 h-4 text-text-secondary" />
                <span className="text-sm text-text-secondary">Location</span>
              </div>
              <span className="text-sm font-medium text-white text-right max-w-[150px] truncate" title={device.location}>
                {device.location}
              </span>
            </div>

            <div className="flex items-center justify-between p-3 rounded-lg bg-white/5 border border-white/5">
              <div className="flex items-center gap-3">
                <Battery className="w-4 h-4 text-text-secondary" />
                <span className="text-sm text-text-secondary">Battery</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-16 h-2 bg-white/10 rounded-full overflow-hidden">
                  <div 
                    className={clsx("h-full rounded-full transition-all", 
                      device.battery > 50 ? "bg-primary" : 
                      device.battery > 20 ? "bg-orange-400" : "bg-alert"
                    )}
                    style={{ width: `${device.battery}%` }}
                  />
                </div>
                <span className="text-sm font-mono text-white">{device.battery}%</span>
              </div>
            </div>
          </div>
        </Card>

        <div className="lg:col-span-2 space-y-6">
          <Card className="h-[400px] flex flex-col">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="text-lg font-bold text-white">Signal Strength</h3>
                <p className="text-sm text-text-secondary">Real-time connectivity metrics</p>
              </div>
              <div className="flex bg-surface-hover rounded-lg p-1 border border-white/5">
                {(['24h', '7d', '30d'] as TimeRange[]).map((range) => (
                  <button
                    key={range}
                    onClick={() => setTimeRange(range)}
                    className={clsx(
                      'px-3 py-1 text-xs font-medium rounded-md transition-all',
                      timeRange === range
                        ? 'bg-surface text-white shadow-sm'
                        : 'text-text-secondary hover:text-white'
                    )}
                  >
                    {range.toUpperCase()}
                  </button>
                ))}
              </div>
            </div>
            <div className="flex-1 min-h-0">
              <Line data={chartData} options={chartOptions} />
            </div>
          </Card>

          <Card>
            <h3 className="text-lg font-bold text-white mb-4">Quick Actions</h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <button className="flex items-center justify-center gap-2 p-4 rounded-xl bg-white/5 border border-white/5 hover:bg-white/10 hover:border-primary/50 transition-all group">
                <RefreshCw className="w-5 h-5 text-primary group-hover:rotate-180 transition-transform duration-500" />
                <span className="font-medium text-white">Reboot Device</span>
              </button>
              
              <button className="flex items-center justify-center gap-2 p-4 rounded-xl bg-white/5 border border-white/5 hover:bg-white/10 hover:border-primary/50 transition-all group">
                <Download className="w-5 h-5 text-blue-400 group-hover:translate-y-1 transition-transform" />
                <span className="font-medium text-white">Update Firmware</span>
              </button>

              <button className="flex items-center justify-center gap-2 p-4 rounded-xl bg-white/5 border border-white/5 hover:bg-white/10 hover:border-primary/50 transition-all group">
                <Activity className="w-5 h-5 text-emerald-400 group-hover:scale-110 transition-transform" />
                <span className="font-medium text-white">Ping Device</span>
              </button>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default DeviceDetails;
