# Build Plan — God's Eye

## Objective
God's Eye is an open-source spatial explorer for navigating a 3D Earth and discovering explicitly authorized public-camera feeds. It supports a keyless open-data mode and an optional single-Google-key high-detail mode without inventing camera coverage.

## Domain Tag
Domain Tag: mode multi-file vite complete open-source react typescript god's

## Selected Design System
Domain Tag: mode multi-file vite complete open-source react typescript god's
Color Palette: Option 2
Typography: Option 1
Rationale: Archivo and Space Grotesk give the original orbital-eye brand a precise, readable spatial-instrument identity, while the restrained grey and scan-blue palette keeps geographic imagery primary.

## Design Aesthetic
Minimalist spatial instrument — a full-viewport Cesium globe, dark translucent instrument panels, fine geographic grid details, cyan-blue focus states, an original orbital-eye mark, and no decorative marketing sections. The immersive application hero is the live globe rather than a photograph.

## Pages
- / — Explorer — onboarding, interactive globe, place discovery, camera pins and public-feed panel
- /about — About — project principles, feed honesty, data sources, limitations and contribution route
- /settings — Settings — local provider keys, connection validation, privacy and reset controls
- * — Not Found — branded recovery route back to the explorer

## Components
No registry components selected: the available marketing headers and footers do not fit a persistent full-screen geospatial application. Navigation, dialogs, controls and the logo will be authored as focused application modules.

## Sections
- First-use provider onboarding
- Full-screen Earth explorer
- Search and navigation controls
- Location and camera discovery
- Public-camera detail panel
- About and responsible-use guidance
- Local settings and privacy controls

## File Structure
src/
  tokens.ts
  animations.ts
  components/brand/Logo.tsx
  components/globe/Globe.tsx
  components/onboarding/Onboarding.tsx
  components/cameras/CameraPanel.tsx
  components/layout/Layout.tsx
  lib/cameras.ts
  lib/configuration.ts
  lib/globe-engine.ts
  data/cameras.ts
  pages/ExplorerPage.tsx
  pages/AboutPage.tsx
  pages/SettingsPage.tsx
  App.tsx
  main.tsx

[FILE] src/components/brand/Logo.tsx
[FILE] src/components/globe/Globe.tsx
[FILE] src/components/onboarding/Onboarding.tsx
[FILE] src/components/cameras/CameraPanel.tsx
[FILE] src/components/layout/Layout.tsx
[FILE] src/lib/cameras.ts
[FILE] src/lib/configuration.ts
[FILE] src/lib/globe-engine.ts
[FILE] src/data/cameras.ts
[FILE] src/pages/ExplorerPage.tsx
[FILE] src/pages/AboutPage.tsx
[FILE] src/pages/SettingsPage.tsx
[FILE] src/App.tsx
[FILE] src/main.tsx
