import React from 'react'
import { Filter, SortAsc } from 'lucide-react'

const ProjectFilters = ({ filters, onFiltersChange, onProjectsSort }) => {
  const sectors = ['IA', 'Biotech', 'Énergie', 'CleanTech', 'HealthTech']
  const trlLevels = ['1-3', '4-6', '7-9']
  const riskLevels = ['Faible', 'Moyen', 'Élevé']

  const sortOptions = [
    { value: 'relevance', label: 'Pertinence IA' },
    { value: 'roi', label: 'Potentiel ROI' },
    { value: 'risk', label: 'Niveau de risque' },
    { value: 'date', label: 'Date de publication' }
  ]

  return (
    <div className="filters-panel">
      <div className="filters-header">
        <Filter size={20} />
        <h3>Filtres & Tri</h3>
      </div>

      <div className="filter-group">
        <label>Secteur Technologique</label>
        <div className="filter-chips">
          {sectors.map(sector => (
            <button
              key={sector}
              className={`chip ${filters.sector === sector ? 'active' : ''}`}
              onClick={() => onFiltersChange({ ...filters, sector })}
            >
              {sector}
            </button>
          ))}
        </div>
      </div>

      <div className="filter-group">
        <label>Niveau de Maturité (TRL)</label>
        <div className="filter-chips">
          {trlLevels.map(level => (
            <button
              key={level}
              className={`chip ${filters.trl === level ? 'active' : ''}`}
              onClick={() => onFiltersChange({ ...filters, trl: level })}
            >
              TRL {level}
            </button>
          ))}
        </div>
      </div>

      <div className="filter-group">
        <label>Niveau de Risque</label>
        <div className="filter-chips">
          {riskLevels.map(risk => (
            <button
              key={risk}
              className={`chip ${filters.risk === risk ? 'active' : ''}`}
              onClick={() => onFiltersChange({ ...filters, risk })}
            >
              {risk}
            </button>
          ))}
        </div>
      </div>

      <div className="filter-group">
        <label>
          <SortAsc size={16} />
          Trier par
        </label>
        <select 
          onChange={(e) => onProjectsSort(e.target.value)}
          className="sort-select"
        >
          {sortOptions.map(option => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      </div>
    </div>
  )
}

export default ProjectFilters