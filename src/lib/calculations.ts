import { HazardData, CalculationResult, SummaryData, PipeData } from './types'

/**
 * Calculate sprinkler demand based on hazard data
 * Q = density * coverage (gpm)
 * P = (Q / K)^2 (psi)
 */
export function calculateSprinklerDemand(hazard: HazardData): CalculationResult {
  const cov = hazard.coverage
  const Q = hazard.density * cov
  const P = Math.pow(Q / hazard.K, 2)
  const total = Q * 1.5 // Assumed area factor
  const op = hazard.opArea / cov

  return { Q, P, total, op }
}

/**
 * Calculate pipe friction loss using Hazen-Williams formula
 * Pf = 4.52 * (Q^1.85) / (C^1.85 * D^4.87) * L
 * Where C=120 for steel pipe
 */
export function calculateFrictionLoss(
  diameter: number,
  length: number,
  flow: number
): number {
  const C = 120 // Hazen-Williams coefficient for steel
  const Pf = (4.52 * Math.pow(flow, 1.85)) / (Math.pow(C, 1.85) * Math.pow(diameter, 4.87)) * length
  return Pf
}

/**
 * Calculate total system demand including elevation
 * Pf_total = Σ(p_i * L_i) + 0.433 * h
 * P_req = P_sprink + Pf + elev
 */
export function calculateSystemDemand(
  pipeData: PipeData,
  sprinklerPressure: number,
  flow: number
): { totalPressure: number; frictionLoss: number } {
  const frictionBranch = calculateFrictionLoss(pipeData.branch.diameter, pipeData.branch.length, flow)
  const frictionCross = calculateFrictionLoss(pipeData.crossMain.diameter, pipeData.crossMain.length, flow)
  const frictionFeed = calculateFrictionLoss(pipeData.feedMain.diameter, pipeData.feedMain.length, flow)

  const totalFriction = frictionBranch + frictionCross + frictionFeed
  const elevationPressure = 0.433 * pipeData.elevation
  const totalPressure = sprinklerPressure + totalFriction + elevationPressure

  return {
    totalPressure,
    frictionLoss: totalFriction,
  }
}

/**
 * Calculate pump horsepower and tank size
 * HP = (GPM * PSI) / (1714 * Efficiency)
 * Assume 70% efficiency
 */
export function calculatePumpAndTank(flow: number, pressure: number, duration: number): SummaryData {
  const efficiency = 0.7
  const pumpHP = (flow * pressure) / (1714 * efficiency)
  const tankSize = flow * duration

  return {
    totalArea: 5000, // Default value - should be calculated from layout
    duration,
    totalDemand: flow,
    totalPressure: pressure,
    pumpHP,
    tankSize,
  }
}
