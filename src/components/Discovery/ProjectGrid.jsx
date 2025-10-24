import React from 'react'
import { useNavigate } from 'react-router-dom'
import { Star, TrendingUp, Users, MapPin } from 'lucide-react'

const ProjectGrid = ({ projects }) => {
  const navigate = useNavigate()

  return (
    <div className="project-grid">
      {projects.map(project => (
        <div 
          key={project.id} 
          className="project-card"
          onClick={() => navigate(`/project/${project.id}`)}
        >
          <div className="card-header">
            <h3>{project.title}</h3>
            <button 
              className="favorite-btn"
              onClick={(e) => {
                e.stopPropagation()
                // Logique favori
              }}
            >
              <Star size={16} />
            </button>
          </div>
          
          <p className="project-description">{project.description}</p>
          
          <div className="project-meta">
            <div className="meta-item">
              <TrendingUp size={16} />
              <span>ROI: {project.roiPotential}</span>
            </div>
            <div className="meta-item">
              <Users size={16} />
              <span>TRL: {project.trl}</span>
            </div>
            <div className="meta-item">
              <MapPin size={16} />
              <span>France</span>
            </div>
          </div>

          <div className="project-tags">
            {project.tags.map((tag, index) => (
              <span key={index} className="tag">{tag}</span>
            ))}
          </div>

          <div className="project-footer">
            <div className="funding-info">
              <span className="funding-amount">{project.funding}</span>
              <span className="funding-label">recherché</span>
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
        </div>
      ))}
    </div>
  )
}

export default ProjectGrid