# God's Eye

An open-source, Google Earth-inspired 3D globe web application for exploring the planet and viewing live public camera feeds. Built with modern React, TypeScript, CesiumJS, Tailwind CSS, and Vite.

---

## Features

- **Google Earth-inspired 3D Globe**: Smooth navigation, full 3D rotation, pitch, zoom, and terrain control powered by CesiumJS.
- **Pinpoint Public Live Feeds**: Curated public cameras and feeds across major world locations (Tokyo, Times Square, Eiffel Tower, Sydney Opera House, and more) with embedded live players and status badges.
- **Location Explorer & Search**: Instant place lookup via OpenStreetMap Nominatim (100% free, zero keys required) with support for optional Google Geocoding.
- **Zero-Key Onboarding**: Launch and run immediately without paying or creating API accounts. Fully functional in free open mode.
- **Custom API Key Support**: Power users can optionally connect Google Photorealistic 3D Tiles and Windy Webcams API keys directly in the client settings (stored strictly in local browser storage, never transmitted to a backend).
- **Google Earth Aesthetic**: Dark spatial HUD styling, telemetry overlays, quick coordinate jumping, and minimalist controls.
- **Fully Modular & Tested**: Clean separation of geospatial utilities, Cesium engine lifecycle, camera providers, configuration storage, and UI panels covered by unit and integration tests.

---

## Tech Stack

- **Framework**: React 19 + TypeScript
- **3D Globe Engine**: CesiumJS (`cesium` + `vite-plugin-static-copy` for asset delivery)
- **Styling**: Tailwind CSS + custom design tokens matching Google Earth spatial HUD
- **Icons**: Lucide React
- **Testing**: Vitest + React Testing Library + jsdom
- **Linter**: Oxlint
- **Bundler**: Vite

---

## Getting Started

### Prerequisites

- Node.js 18+ or 20+
- npm or pnpm

### Installation

```bash
# Clone the repository
git clone https://github.com/hassan155/godseye.git
cd godseye

# Install dependencies
npm install

# Start the local development server
npm run dev
```

Visit `http://localhost:5173` to explore the globe.

### Running Tests and Lint

```bash
# Run unit and integration tests
npm test

# Run Oxlint
npm run lint

# Build production bundle
npm run build
```

---

## How to Build & Deploy to NOVA (runnova.ai)

You can build and deploy God's Eye directly to your own NOVA account directly from the command line using NOVA CLI.

### 1. Install & Authenticate with NOVA CLI

If you haven't installed the NOVA CLI:
```bash
# Verify your CLI installation or install via npm
npm install -g @nova/cli
# or use your preferred package manager
```

Log in to your account:
```bash
nova auth login
```
Follow the browser or token prompt to connect your account at [runnova.ai](https://runnova.ai).

### 2. Verify Your Build Locally

Ensure all production assets compile cleanly:
```bash
npm run build
```
This produces the static distribution bundle in `./dist/`.

### 3. Deploy to NOVA

Deploy the production build directly from the root of the project:
```bash
nova deploy --prod
```
Or if deploying static output directly:
```bash
nova deploy ./dist --name godseye
```

You can view your deployment logs and live URL in your terminal or at [runnova.ai](https://runnova.ai).

---

## Contributing

Contributions are welcome! Please feel free to open issues or submit pull requests:

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Ensure all tests and lint checks pass (`npm test && npm run lint && npm run build`)
4. Commit your changes with clear, concise commit messages
5. Open a Pull Request

---

## License

MIT License. See [LICENSE](LICENSE) for details.
