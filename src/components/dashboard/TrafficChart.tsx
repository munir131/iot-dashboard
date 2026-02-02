import { useRef } from 'react';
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
import { Line } from 'react-chartjs-2';
import 'chartjs-adapter-date-fns';
import { useData } from '../../context/DataContext';
import Card from '../common/Card';
import { TimeRange } from '../../types';
import clsx from 'clsx';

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

const TrafficChart = () => {
  const { history, timeRange, setTimeRange } = useData();
  const chartRef = useRef<any>(null);

  const ranges: TimeRange[] = ['24h', '7d', '30d'];

  const data = {
    datasets: [
      {
        label: 'Network Traffic',
        data: history.map(h => ({ x: h.timestamp, y: h.value })),
        fill: true,
        borderColor: '#7C3AED',
        backgroundColor: (context: any) => {
          const ctx = context.chart.ctx;
          const gradient = ctx.createLinearGradient(0, 0, 0, 400);
          gradient.addColorStop(0, 'rgba(124, 58, 237, 0.5)');
          gradient.addColorStop(1, 'rgba(124, 58, 237, 0)');
          return gradient;
        },
        tension: 0.4,
        pointRadius: 0,
        pointHoverRadius: 4,
        borderWidth: 2,
      },
    ],
  };

  const options: any = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false,
      },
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
          displayFormats: {
            hour: 'HH:mm',
            day: 'MMM dd',
          },
        },
        grid: {
          display: false,
          drawBorder: false,
        },
        ticks: {
          color: '#94A3B8',
          font: {
            family: 'JetBrains Mono',
            size: 10,
          },
          maxTicksLimit: 8,
        },
      },
      y: {
        grid: {
          color: 'rgba(255, 255, 255, 0.05)',
          drawBorder: false,
        },
        ticks: {
          color: '#94A3B8',
          font: {
            family: 'JetBrains Mono',
            size: 10,
          },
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
    <Card className="h-[400px] flex flex-col">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-lg font-bold text-white">Network Traffic</h3>
          <p className="text-sm text-text-secondary">Real-time data transmission rates</p>
        </div>
        <div className="flex bg-surface-hover rounded-lg p-1 border border-white/5">
          {ranges.map((range) => (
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
        <Line ref={chartRef} data={data} options={options} />
      </div>
    </Card>
  );
};

export default TrafficChart;
