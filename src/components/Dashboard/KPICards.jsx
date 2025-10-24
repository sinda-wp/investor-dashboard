import React from 'react'
import { TrendingUp, Briefcase, DollarSign, Target } from 'lucide-react'

const KPICards = () => {
  const kpis = [
    {
      icon: Target,
      label: "Opportunités Correspondantes",
      value: "12",
      change: "+2"
    },
    {
      icon: Briefcase,
      label: "Investissements Actifs",
      value: "8",
      change: "+1"
    },
    {
      icon: TrendingUp,
      label: "Rendement Moyen",
      value: "24%",
      change: "+3%"
    },
    {
      icon: DollarSign,
      label: "Capital Engagé",
      value: "€4.2M",
      change: "+€500K"
    }
  ]

  return (
    <div className="kpi-grid">
      {kpis.map((kpi, index) => (
        <div key={index} className="kpi-card">
          <div className="kpi-header">
            <kpi.icon size={24} />
            <span className="kpi-label">{kpi.label}</span>
          </div>
          <div className="kpi-value">{kpi.value}</div>
          <div className="kpi-change positive">{kpi.change}</div>
        </div>
      ))}
    </div>
  )
}

export default KPICards