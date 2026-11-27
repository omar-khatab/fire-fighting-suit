'use client'

import { useState, useEffect } from 'react'
import Header from '@/components/Header'
import TabNavigation from '@/components/TabNavigation'
import HazardTab from '@/components/HazardTab'
import HydraulicsTab from '@/components/HydraulicsTab'
import SummaryTab from '@/components/SummaryTab'
import { HazardData, PipeData, SummaryData } from '@/lib/types'
import { calculateSprinklerDemand, calculateSystemDemand, calculatePumpAndTank } from '@/lib/calculations'

export default function Home() {
  const [activeTab, setActiveTab] = useState('hazard')
  const [hazard, setHazard] = useState<HazardData>({
    hazard: 'ordinary1',
    density: 0.15,
    coverage: 130,
    opArea: 1500,
    K: 5.6,
  })
  const [pipeData, setPipeData] = useState<PipeData>({
    branch: { diameter: 1, length: 50 },
    crossMain: { diameter: 2, length: 100 },
    feedMain: { diameter: 3, length: 50 },
    elevation: 20,
  })
  const [summary, setSummary] = useState<SummaryData>({
    totalArea: 5000,
    duration: 30,
    totalDemand: 0,
    totalPressure: 0,
    pumpHP: 0,
    tankSize: 0,
  })

  useEffect(() => {
    // Calculate sprinkler demand
    const sprinklerResult = calculateSprinklerDemand(hazard)

    // Calculate system demand
    const systemResult = calculateSystemDemand(pipeData, sprinklerResult.P, sprinklerResult.Q)

    // Calculate pump and tank
    const duration = 30 // Default 30 minutes
    const pumpResult = calculatePumpAndTank(sprinklerResult.Q, systemResult.totalPressure, duration)

    setSummary({
      totalArea: hazard.opArea,
      duration,
      totalDemand: sprinklerResult.Q,
      totalPressure: systemResult.totalPressure,
      pumpHP: pumpResult.pumpHP,
      tankSize: pumpResult.tankSize,
    })
  }, [hazard, pipeData])

  return (
    <div className="min-h-screen">
      <Header />
      <TabNavigation activeTab={activeTab} onTabChange={setActiveTab} />

      <main className="mx-auto max-w-[1320px] px-4 md:px-6 py-5">
        {activeTab === 'hazard' && <HazardTab hazard={hazard} setHazard={setHazard} />}
        {activeTab === 'hydraulics' && <HydraulicsTab pipeData={pipeData} setPipeData={setPipeData} />}
        {activeTab === 'summary' && <SummaryTab summary={summary} />}
      </main>
    </div>
  )
}
