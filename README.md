<div align="center">
  <img src="./public/fake-gps-1.png" alt="Fake GPS Detection Banner" width="100%">
</div>

# 🌍 Fake GPS Detection

A sophisticated web application built with **Next.js 16** and **React 19** that detects GPS spoofing and fake location data using multiple advanced detection algorithms.

## 🎯 Overview

This application provides a comprehensive solution for detecting fake GPS locations by analyzing multiple patterns and inconsistencies that typically occur when GPS coordinates are spoofed. Perfect for applications requiring location verification, anti-fraud systems, or security auditing.

## ✨ Features

### 🔍 Multi-Layer Detection System

The application employs **7 independent detection mechanisms** to identify fake GPS signals:

1. **Movement Speed Analysis** - Detects unrealistic travel speeds between location updates
2. **Accuracy Pattern Recognition** - Identifies suspiciously consistent or unrealistic accuracy readings
3. **Acquisition Time Verification** - Flags GPS locks that occur too quickly to be genuine
4. **Coordinate Precision Analysis** - Detects artificially rounded coordinates
5. **IP Geolocation Cross-Verification** - Compares GPS location with IP-based geolocation
6. **Geolocation Properties Validation** - Checks for missing or unrealistic sensor properties
7. **Permission Timing Analysis** - Monitors suspiciously fast permission grants

### 📊 Risk Assessment

- **Weighted Scoring System** - Intelligent algorithm assigns different weights to detection methods based on reliability
- **Real-time Analysis** - Continuous monitoring with location history tracking
- **Comprehensive Reporting** - Detailed breakdown of all detection checks with suspicion scores

### 🎨 Modern User Interface

- Clean, responsive design built with **TailwindCSS 4**
- Real-time status updates and visual feedback
- Detailed results display with color-coded risk levels
- Mobile-friendly layout

## 🚀 Getting Started

### Prerequisites

- **Node.js** (v20 or higher recommended)
- **npm**, **yarn**, **pnpm**, or **bun** package manager

### Installation

1. Clone the repository:

```bash
git clone <repository-url>
cd fake-gps-detection
```

2. Install dependencies:

```bash
npm install
# or
yarn install
# or
pnpm install
# or
bun install
```

3. Run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

### Production Build

```bash
npm run build
npm run start
```

## 🏗️ Project Structure

```
fake-gps-detection/
├── src/
│   ├── app/                    # Next.js app directory
│   │   ├── page.tsx           # Main entry point
│   │   ├── layout.tsx         # Root layout
│   │   └── globals.css        # Global styles
│   ├── components/
│   │   └── features/
│   │       └── FakeGPSDetection/
│   │           ├── index.tsx              # Main detection component
│   │           └── components/            # UI sub-components
│   │               ├── HeaderCard.tsx
│   │               ├── CurrentLocationCard.tsx
│   │               └── DetectionResultCard.tsx
│   ├── types/
│   │   ├── detection.types.ts # Detection result interfaces
│   │   └── location.types.ts  # Location data interfaces
│   └── utils/
│       └── fakeGPS.utils.ts   # Core detection algorithms
├── public/                     # Static assets
└── package.json
```

## 🔬 How It Works

### Detection Algorithms

#### 1. **Movement Speed Check**

Calculates speed between consecutive GPS readings using the Haversine formula. Flags speeds exceeding 500 km/h as suspicious.

#### 2. **Accuracy Pattern Analysis**

Monitors accuracy values over time. Real GPS typically shows natural variation, while fake GPS often has:

- Perfectly consistent accuracy values
- Unrealistic precision (e.g., exactly 0m or suspiciously low values)

#### 3. **Acquisition Time Monitoring**

Genuine GPS signals require time to acquire satellite locks. Instant GPS fixes (< 100ms) are flagged as suspicious.

#### 4. **Coordinate Precision**

Real GPS coordinates have natural decimal precision. Artificially rounded coordinates (< 4 decimal places) indicate spoofing.

#### 5. **IP Geolocation Verification**

Cross-references GPS coordinates with IP-based location using the [ipapi.co](https://ipapi.co) service. Significant discrepancies (> 100km) are flagged.

#### 6. **Geolocation Properties**

Validates that essential GPS properties (altitude, heading, speed) are present and realistic. Many spoofing tools omit these properties.

#### 7. **Permission Timing**

Tracks how quickly location permissions are granted. Instant grants may indicate automated/spoofed responses.

### Risk Scoring

The application uses a **weighted scoring system** where each detection method contributes to an overall suspicion score (0-100%):

- **0-20%**: LOW RISK - Location appears genuine
- **21-40%**: MEDIUM RISK - Some suspicious patterns detected
- **41-50%**: HIGH RISK - Multiple indicators of fake GPS
- **51-100%**: VERY HIGH RISK - Clear spoofing detected

Critical indicators like geolocation property tampering and IP mismatch receive higher weights (1.5-2x) in the final calculation.

## 🛠️ Technology Stack

- **Framework**: [Next.js 16](https://nextjs.org/) (App Router)
- **UI Library**: [React 19](https://react.dev/)
- **Language**: [TypeScript 5](https://www.typescriptlang.org/)
- **Styling**: [TailwindCSS 4](https://tailwindcss.com/)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Runtime**: Compatible with Node.js and Bun

## 📝 Usage Example

1. **Click "Start GPS Detection"** - The app will request location permissions
2. **Grant Permissions** - Allow the browser to access your location
3. **View Results** - Real-time detection results will appear showing:
   - Current GPS coordinates and accuracy
   - Number of location samples collected
   - Detailed breakdown of each detection check
   - Overall risk assessment with suspicion score

## ⚠️ Important Notes

### Browser Compatibility

- Requires a modern browser with Geolocation API support
- HTTPS is required for geolocation in production (except localhost)
- Some detection methods may have reduced accuracy on certain browsers

### Privacy & Security

- Location data is processed entirely in the browser
- IP geolocation requests are cached for 1 hour to minimize external API calls
- No location data is stored or transmitted to external servers (except for IP geolocation via ipapi.co)

### Limitations

- IP geolocation accuracy varies by provider and user's network
- Mobile devices in power-saving mode may exhibit unusual GPS behavior
- Some detection methods may produce false positives in edge cases (e.g., aircraft, high-speed trains)

## 🧪 Development

### Run Linting

```bash
npm run lint
```

### Project Configuration

- **TypeScript**: Configured in `tsconfig.json`
- **ESLint**: Configured in `eslint.config.mjs`
- **Tailwind**: Configured in `postcss.config.mjs`

## 📄 License

This project is private and intended for learning purposes.

## 🤝 Contributing

This is a learning project. Feel free to fork and experiment with your own enhancements!

## 📚 Learn More

- [Next.js Documentation](https://nextjs.org/docs)
- [React Documentation](https://react.dev)
- [Geolocation API](https://developer.mozilla.org/en-US/docs/Web/API/Geolocation_API)
- [Haversine Formula](https://en.wikipedia.org/wiki/Haversine_formula)

---

**Built with ❤️ using Next.js 16 and React 19**
