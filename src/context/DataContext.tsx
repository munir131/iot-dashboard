import React, { createContext, useContext, useEffect, useState } from 'react';
import { Device, DashboardStats, Metric, TimeRange } from '../types';
import { mockDataManager } from '../services/MockDataManager';

interface DataContextType {
  devices: Device[];
  stats: DashboardStats;
  history: Metric[];
  timeRange: TimeRange;
  setTimeRange: (range: TimeRange) => void;
  loading: boolean;
  updateInterval: number;
  isPaused: boolean;
  setUpdateInterval: (ms: number) => void;
  toggleSimulation: (isPaused: boolean) => void;
  clearHistory: () => void;
}

const DataContext = createContext<DataContextType | undefined>(undefined);

export const DataProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [devices, setDevices] = useState<Device[]>([]);
  const [stats, setStats] = useState<DashboardStats>({
    activeDevices: 0,
    onlinePercentage: 0,
    totalAlerts: 0,
    traffic: 0
  });
  const [history, setHistory] = useState<Metric[]>([]);
  const [timeRange, setTimeRange] = useState<TimeRange>('24h');
  const [loading, setLoading] = useState(true);
  const [updateInterval, setUpdateIntervalState] = useState(mockDataManager.getUpdateInterval());
  const [isPaused, setIsPaused] = useState(mockDataManager.getIsPaused());

  const setUpdateInterval = (ms: number) => {
    mockDataManager.setUpdateInterval(ms);
    setUpdateIntervalState(ms);
  };

  const toggleSimulation = (paused: boolean) => {
    mockDataManager.toggleSimulation(paused);
    setIsPaused(paused);
  };

  const clearHistory = () => {
    mockDataManager.clearHistory();
  };

  useEffect(() => {
    const fetchData = () => {
      setDevices(mockDataManager.getDevices());
      setStats(mockDataManager.getStats());
      setHistory(mockDataManager.getHistory(timeRange));
      setLoading(false);
    };

    fetchData();
    mockDataManager.startSimulation();

    const unsubscribe = mockDataManager.subscribe(() => {
      fetchData();
    });

    return () => {
      unsubscribe();
      mockDataManager.stopSimulation();
    };
  }, [timeRange]);

  return (
    <DataContext.Provider value={{ 
      devices, 
      stats, 
      history, 
      timeRange, 
      setTimeRange, 
      loading,
      updateInterval,
      isPaused,
      setUpdateInterval,
      toggleSimulation,
      clearHistory
    }}>
      {children}
    </DataContext.Provider>
  );
};

export const useData = () => {
  const context = useContext(DataContext);
  if (context === undefined) {
    throw new Error('useData must be used within a DataProvider');
  }
  return context;
};
