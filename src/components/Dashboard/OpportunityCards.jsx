import React from 'react'
import { useNavigate } from 'react-router-dom'
import { Star, TrendingUp, Users } from 'lucide-react'
import { mockProjects } from '../../data/mockData'

const OpportunityCards = () => {
  const navigate = useNavigate()

  return (
    <div className="opportunity-section">
      <div className="section-header">
        <h2>🎯 Opportunités du Jour (IA)</h2>
        <button className="see-all-btn">Voir tout</button>
      </div>
      <div className="opportunity-grid">
        {mockProjects.slice(0, 3).map((project) => (
          <div 
            key={project.id} 
            className="opportunity-card"
            onClick={() => navigate(`/project/${project.id}`)}
          >
            <div className="card-header">
              <h3>{project.title}</h3>
              <button className="favorite-btn">
                <Star size={16} />
              </button>
            </div>
            <p className="project-description">{project.description}</p>
            
            <div className="project-metrics">
              <div className="metric">
                <TrendingUp size={16} />
                <span>Potentiel ROI: {project.roiPotential}</span>
              </div>
              <div className="metric">
                <Users size={16} />
                <span>TRL: {project.trl}</span>
              </div>
            </div>
            
            <div className="project-tags">
              {project.tags.map((tag, index) => (
                <span key={index} className="tag">{tag}</span>
              ))}
            </div>
            
            <div className="ia-score">
              <div 
                className="score-bar"
                style={{ '--score': project.iaScore }}
              >
                <div className="score-fill"></div>
              </div>
              <span>Score IA: {project.iaScore}%</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default OpportunityCards