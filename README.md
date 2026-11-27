# Fire Fighting Suite - NFPA 13

A professional hydraulic calculator for fire sprinkler systems based on NFPA 13 (2022) standards. Built with Next.js 15, TypeScript, and Tailwind CSS.

## Features

- **Hazard Classification**: Select from standard NFPA 13 hazard types (Light, Ordinary Group 1 & 2, Extra Group 1 & 2)
- **Sprinkler Calculations**: Automatic calculation of flow rate (Q) and pressure (P) based on density, coverage, and K-factor
- **Hydraulic Analysis**: Hazen-Williams formula for pipe friction loss calculation
- **System Sizing**: Automatic pump horsepower and water tank sizing
- **Bilingual Interface**: English and Arabic labels throughout
- **Real-time Updates**: Live calculation updates as you modify parameters

## Installation

1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser

## Project Structure

```
firefighting-suit/
├── src/
│   ├── app/
│   │   ├── layout.tsx          # Root layout with metadata
│   │   ├── page.tsx            # Main application page
│   │   └── globals.css         # Global styles and Tailwind imports
│   ├── components/
│   │   ├── Header.tsx          # Application header
│   │   ├── TabNavigation.tsx   # Tab navigation component
│   │   ├── HazardTab.tsx       # Hazard classification inputs
│   │   ├── HydraulicsTab.tsx   # Pipe and hydraulic inputs
│   │   └── SummaryTab.tsx      # Results summary display
│   └── lib/
│       ├── types.ts            # TypeScript type definitions
│       └── calculations.ts     # Hydraulic calculation functions
├── public/                     # Static assets
├── package.json
├── tsconfig.json
├── tailwind.config.ts
├── next.config.js
└── README.md
```

## Calculation Methods

### Sprinkler Demand
- **Flow Rate (Q)**: `Q = density × coverage` (gpm)
- **Pressure (P)**: `P = (Q / K)²` (psi)

### Pipe Friction Loss (Hazen-Williams)
- **Formula**: `Pf = 4.52 × (Q^1.85) / (C^1.85 × D^4.87) × L`
- **C**: 120 (Steel pipe, Schedule 40)
- **D**: Pipe diameter (inches)
- **L**: Pipe length (feet)

### System Pressure
- **Total Pressure**: `P_req = P_sprink + Pf_total + elevation_pressure`
- **Elevation Pressure**: `0.433 × height` (psi/ft)

### Pump Sizing
- **Horsepower**: `HP = (GPM × PSI) / (1714 × Efficiency)`
- **Efficiency**: 70% (assumed)
- **Tank Size**: `GPM × duration` (gallons)

## NFPA 13 Compliance

This calculator follows NFPA 13-2022 standards:
- Table 4.2.1.1 for hazard classifications
- Standard K-factor sprinklers
- Operating area requirements
- Hose stream allowances included

## Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Fonts**: JetBrains Mono (technical), IBM Plex Sans Arabic (Arabic support)

## Build for Production

```bash
npm run build
npm start
```

## Disclaimer

This tool is for estimation purposes only. Always verify calculations with a certified fire protection engineer and ensure compliance with local fire department requirements. Apply a 10% safety factor for final equipment selection.

## License

Proprietary - For professional use only.
