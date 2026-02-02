export type DeviceType = 'Zigbee' | 'LoRa' | 'ESP32' | 'Bluetooth';
export type DeviceStatus = 'online' | 'offline' | 'maintenance' | 'error';

export interface Device {
  id: string;
  name: string;
  type: DeviceType;
  status: DeviceStatus;
  battery: number;
  location: string;
  ip: string;
  lastSeen: Date;
  manufacturer: string;
}

export interface Metric {
  timestamp: string;
  value: number;
  deviceId: string;
}

export interface DashboardStats {
  activeDevices: number;
  onlinePercentage: number;
  totalAlerts: number;
  traffic: number;
}

export type TimeRange = '24h' | '7d' | '30d';
