import React from 'react'
import { TrendingUp, TrendingDown, DollarSign, Package } from 'lucide-react'

const Portfolio = () => {
  const investments = [
    {
      id: 1,
      name: "NeuroTech AI",
      sector: "HealthTech",
      amount: "€500K",
      date: "15/01/2024",
      currentValue: "€650K",
      return: "+30%",
      status: "positive"
    },
    {
      id: 2,
      name: "SolarFlow Energy",
      sector: "CleanTech",
      amount: "€750K",
      date: "22/02/2024",
      currentValue: "€820K",
      return: "+9.3%",
      status: "positive"
    }
  ]

  return (
    <div className="portfolio-page">
      <div className="page-header">
        <h1>Gestion du Portfolio</h1>
        <p>Suivez vos investissements et leur performance</p>
      </div>

      <div className="portfolio-stats">
        <div className="stat-card">
          <div className="stat-icon">
            <DollarSign size={24} />
          </div>
          <div className="stat-info">
            <span className="stat-label">Valeur Totale</span>
            <span className="stat-value">€1.47M</span>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon positive">
            <TrendingUp size={24} />
          </div>
          <div className="stat-info">
            <span className="stat-label">Performance</span>
            <span className="stat-value">+18.5%</span>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon">
            <Package size={24} />
          </div>
          <div className="stat-info">
            <span className="stat-label">Investissements</span>
            <span className="stat-value">8</span>
          </div>
        </div>
      </div>

      <div className="investments-list">
        <h2>Investissements Actifs</h2>
        <div className="table-container">
          <table className="investments-table">
            <thead>
              <tr>
                <th>Projet</th>
                <th>Secteur</th>
                <th>Montant Investi</th>
                <th>Date</th>
                <th>Valeur Actuelle</th>
                <th>Rendement</th>
              </tr>
            </thead>
            <tbody>
              {investments.map(investment => (
                <tr key={investment.id}>
                  <td>
                    <strong>{investment.name}</strong>
                  </td>
                  <td>
                    <span className="sector-tag">{investment.sector}</span>
                  </td>
                  <td>{investment.amount}</td>
                  <td>{investment.date}</td>
                  <td>{investment.currentValue}</td>
                  <td>
                    <span className={`return ${investment.status}`}>
                      {investment.return}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}

export default Portfolio