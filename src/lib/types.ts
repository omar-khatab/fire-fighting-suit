export interface HazardData {
  hazard: string
  density: number
  coverage: number
  opArea: number
  K: number
}

export interface PipeData {
  branch: { diameter: number; length: number }
  crossMain: { diameter: number; length: number }
  feedMain: { diameter: number; length: number }
  elevation: number
}

export interface CalculationResult {
  Q: number
  P: number
  total: number
  op: number
}

export interface SummaryData {
  totalArea: number
  duration: number
  totalDemand: number
  totalPressure: number
  pumpHP: number
  tankSize: number
}
