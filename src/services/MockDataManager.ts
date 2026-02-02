import { faker } from '@faker-js/faker';
import { subDays, subHours, addSeconds } from 'date-fns';
import { Device, DeviceType, Metric, DashboardStats, TimeRange } from '../types';

class MockDataManager {
  private devices: Device[] = [];
  private trafficHistory: Metric[] = [];
  private intervalId: ReturnType<typeof setInterval> | null = null;
  private listeners: (() => void)[] = [];
  private updateIntervalMs: number = 3000;
  private isPaused: boolean = false;

  constructor() {
    this.initializeData();
  }

  private initializeData() {
    for (let i = 0; i < 50; i++) {
      this.devices.push(this.generateDevice());
    }

    const now = new Date();
    let currentTime = subDays(now, 30);
    
    while (currentTime <= now) {
      this.trafficHistory.push({
        timestamp: currentTime.toISOString(),
        value: faker.number.int({ min: 10, max: 100 }),
        deviceId: 'global'
      });
      currentTime = addSeconds(currentTime, 3600);
    }
  }

  private generateDevice(): Device {
    const types: DeviceType[] = ['Zigbee', 'LoRa', 'ESP32', 'Bluetooth'];
    const manufacturers = ['Bosch', 'Espressif', 'Siemens', 'Honeywell', 'Philips'];

    return {
      id: faker.string.uuid(),
      name: `${faker.word.adjective()} ${faker.word.noun()}`.toUpperCase(),
      type: faker.helpers.arrayElement(types),
      status: faker.helpers.weightedArrayElement([
        { weight: 0.7, value: 'online' },
        { weight: 0.1, value: 'offline' },
        { weight: 0.1, value: 'maintenance' },
        { weight: 0.1, value: 'error' }
      ]),
      battery: faker.number.int({ min: 0, max: 100 }),
      location: `${faker.location.buildingNumber()} ${faker.location.street()}`,
      ip: faker.internet.ipv4(),
      lastSeen: faker.date.recent(),
      manufacturer: faker.helpers.arrayElement(manufacturers)
    };
  }

  public startSimulation() {
    if (this.intervalId) clearInterval(this.intervalId);

    this.intervalId = setInterval(() => {
      if (!this.isPaused) {
        this.updateSimulation();
        this.notifyListeners();
      }
    }, this.updateIntervalMs);
  }

  public stopSimulation() {
    if (this.intervalId) {
      clearInterval(this.intervalId);
      this.intervalId = null;
    }
  }

  private updateSimulation() {
    const numUpdates = faker.number.int({ min: 1, max: 2 });
    for (let i = 0; i < numUpdates; i++) {
      const index = faker.number.int({ min: 0, max: this.devices.length - 1 });
      const device = this.devices[index];
      
      if (Math.random() > 0.7) {
        device.status = faker.helpers.weightedArrayElement([
          { weight: 0.8, value: 'online' },
          { weight: 0.1, value: 'offline' },
          { weight: 0.05, value: 'maintenance' },
          { weight: 0.05, value: 'error' }
        ]);
      }
      
      if (device.status === 'online') {
        device.battery = Math.max(0, device.battery - 0.1);
        device.lastSeen = new Date();
      }
    }

    this.trafficHistory.push({
      timestamp: new Date().toISOString(),
      value: faker.number.int({ min: 20, max: 120 }),
      deviceId: 'global'
    });

    if (this.trafficHistory.length > 2000) {
      this.trafficHistory.shift();
    }
  }

  public subscribe(listener: () => void) {
    this.listeners.push(listener);
    return () => {
      this.listeners = this.listeners.filter(l => l !== listener);
    };
  }

  private notifyListeners() {
    this.listeners.forEach(l => l());
  }

  public getDevices(): Device[] {
    return [...this.devices];
  }

  public getStats(): DashboardStats {
    const active = this.devices.filter(d => d.status === 'online').length;
    const total = this.devices.length;
    const alerts = this.devices.filter(d => d.status === 'error' || d.battery < 20).length;
    
    const now = new Date();
    const oneDayAgo = subHours(now, 24);
    const recentTraffic = this.trafficHistory
      .filter(m => new Date(m.timestamp) > oneDayAgo)
      .reduce((acc, curr) => acc + curr.value, 0);

    return {
      activeDevices: active,
      onlinePercentage: Math.round((active / total) * 100),
      totalAlerts: alerts,
      traffic: recentTraffic
    };
  }

  public getHistory(range: TimeRange): Metric[] {
    const now = new Date();
    let startDate: Date;

    switch (range) {
      case '24h':
        startDate = subHours(now, 24);
        break;
      case '7d':
        startDate = subDays(now, 7);
        break;
      case '30d':
        startDate = subDays(now, 30);
        break;
    }

    return this.trafficHistory.filter(m => new Date(m.timestamp) >= startDate);
  }

  public getDeviceById(id: string): Device | undefined {
    return this.devices.find(d => d.id === id);
  }

  public getDeviceHistory(id: string, range: TimeRange): Metric[] {
    const history: Metric[] = [];
    const now = new Date();
    let startDate: Date;
    let intervalInSeconds: number;

    switch (range) {
      case '24h':
        startDate = subHours(now, 24);
        intervalInSeconds = 3600;
        break;
      case '7d':
        startDate = subDays(now, 7);
        intervalInSeconds = 3600 * 6;
        break;
      case '30d':
        startDate = subDays(now, 30);
        intervalInSeconds = 3600 * 24;
        break;
    }

    let currentTime = startDate;
    let seed = id.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);
    const random = () => {
      const x = Math.sin(seed++) * 10000;
      return x - Math.floor(x);
    };

    while (currentTime <= now) {
      history.push({
        timestamp: currentTime.toISOString(),
        value: Math.floor(random() * 100),
        deviceId: id
      });
      currentTime = addSeconds(currentTime, intervalInSeconds);
    }

    return history;
  }

  public setUpdateInterval(ms: number) {
    this.updateIntervalMs = ms;
    if (this.intervalId) {
      this.startSimulation();
    }
  }

  public toggleSimulation(isPaused: boolean) {
    this.isPaused = isPaused;
  }

  public clearHistory() {
    this.trafficHistory = [];
    this.notifyListeners();
  }

  public getUpdateInterval(): number {
    return this.updateIntervalMs;
  }

  public getIsPaused(): boolean {
    return this.isPaused;
  }
}

export const mockDataManager = new MockDataManager();
