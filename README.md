# IoT Data Dashboard

A modern, high-performance IoT dashboard built with **React**, **TypeScript**, and **Tailwind CSS**. 
This application features a robust **client-side simulation engine** (`MockDataManager`) that generates realistic real-time device traffic and status updates without needing a backend server.

![Neo-Industrial UI](https://img.shields.io/badge/UI-Neo--Industrial-0B0E14)
![React](https://img.shields.io/badge/React-18-61DAFB?logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5.0-3178C6?logo=typescript)
![Vite](https://img.shields.io/badge/Vite-5.0-646CFF?logo=vite)

## 🚀 Features

### 📊 Real-Time Dashboard
- **Live Traffic Visualization**: Interactive 7-day time-series area chart (powered by Chart.js) that updates in real-time.
- **Dynamic Stats**: Monitor "Active Devices", "Online %", "Total Alerts", and "Network Traffic" with trend indicators.
- **Time Controls**: Toggle between 24h, 7d, and 30d historical views.

### 📱 Device Management
- **Detailed Inventory**: Sortable table of 50+ simulated devices (Zigbee, LoRa, ESP32, etc.).
- **Live Status**: Real-time indicators for Online/Offline status and battery levels.
- **Device Details**: Click any device to view specific performance metrics and execute mock actions (Reboot, Ping).

### ⚙️ Simulation Engine
- **Browser-Based Mocking**: Runs entirely on the client. No database or API required.
- **Configurable Controls**: 
  - Pause/Resume simulation.
  - Adjust update speed (500ms to 10s).
  - Clear historical data.
- **Realistic Generation**: Uses `@faker-js/faker` to generate consistent, realistic device names, IPs, and locations.

## 🛠️ Tech Stack

- **Framework**: [React 18](https://react.dev/) + [Vite](https://vitejs.dev/)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/) + `clsx` / `tailwind-merge`
- **Charts**: [Chart.js](https://www.chartjs.org/) + `react-chartjs-2`
- **Icons**: [Lucide React](https://lucide.dev/)
- **Data Mocking**: [@faker-js/faker](https://fakerjs.dev/)

## 📦 Getting Started

### Prerequisites
- Node.js (v18 or higher)
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/munir131/iot-dashboard.git
   cd iot-dashboard
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```
   Open `http://localhost:5173` in your browser.

### Building for Production

To create an optimized build with code splitting:

```bash
npm run build
```

The output will be in the `dist/` directory.

## 📂 Project Structure

```
src/
├── components/
│   ├── common/       # Reusable UI components (Card, Badge)
│   ├── dashboard/    # Dashboard-specific widgets (StatsGrid, TrafficChart)
│   ├── devices/      # Device-related components (DeviceTable)
│   └── layout/       # App shell (Sidebar, Topbar)
├── context/          # React Context (DataContext for global state)
├── hooks/            # Custom hooks (useData)
├── pages/            # Route views (Dashboard, Devices, Settings)
├── services/         # Mock Data Engine logic (MockDataManager.ts)
└── types/            # TypeScript interfaces
```

## 🎨 Theme

The application uses a **"Neo-Industrial"** dark theme by default:
- **Background**: Deep Space (`#0B0E14`)
- **Surface**: Void Grey (`#151921`)
- **Primary Accent**: Neon Mint / Violet (`#7C3AED`)
- **Typography**: Manrope (Headings) & JetBrains Mono (Data)

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.
