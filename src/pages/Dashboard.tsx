import StatsGrid from '../components/dashboard/StatsGrid';
import TrafficChart from '../components/dashboard/TrafficChart';

const Dashboard = () => {
  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-white mb-2">Dashboard</h1>
        <p className="text-text-secondary">System overview and real-time metrics</p>
      </div>
      
      <StatsGrid />
      <TrafficChart />
    </div>
  );
};

export default Dashboard;
