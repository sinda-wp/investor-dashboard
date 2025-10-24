import React, { useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { ArrowLeft, Star, Download, MessageCircle, Users, TrendingUp, Shield, FileText } from 'lucide-react'
import { mockProjects } from '../data/mockData'

const ProjectDetail = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const [activeTab, setActiveTab] = useState('overview')

  const project = mockProjects.find(p => p.id === parseInt(id))

  if (!project) {
    return <div>Projet non trouvé</div>
  }

  const tabs = [
    { id: 'overview', label: 'Vue d\'ensemble', icon: FileText },
    { id: 'team', label: 'Équipe', icon: Users },
    { id: 'financial', label: 'Analyse Financière', icon: TrendingUp },
    { id: 'documents', label: 'Documents', icon: Download }
  ]

  return (
    <div className="project-detail">
      {/* Header */}
      <div className="detail-header">
        <button className="back-btn" onClick={() => navigate(-1)}>
          <ArrowLeft size={20} />
          Retour
        </button>
        <div className="header-actions">
          <button className="btn secondary">
            <MessageCircle size={16} />
            Contacter
          </button>
          <button className="btn primary">
            <Star size={16} />
            Ajouter aux favoris
          </button>
        </div>
      </div>

      {/* Project Header */}
      <div className="project-header">
        <div className="project-title">
          <h1>{project.title}</h1>
          <div className="project-meta">
            <span className="sector-tag">{project.sector}</span>
            <span className="trl">TRL {project.trl}</span>
          </div>
        </div>
        <div className="project-score">
          <div className="score-circle">
            <span>{project.iaScore}%</span>
          </div>
          <span>Score IA</span>
        </div>
      </div>

      {/* Tabs */}
      <div className="tabs">
        {tabs.map(tab => (
          <button
            key={tab.id}
            className={`tab ${activeTab === tab.id ? 'active' : ''}`}
            onClick={() => setActiveTab(tab.id)}
          >
            <tab.icon size={16} />
            {tab.label}
          </button>
        ))}
      </div>

      {/* Tab Content */}
      <div className="tab-content">
        {activeTab === 'overview' && (
          <div className="overview-grid">
            <div className="overview-main">
              <div className="card">
                <h3>Description du Projet</h3>
                <p>{project.description}</p>
              </div>

              <div className="card">
                <h3>Innovation Technologique</h3>
                <p>Solution brevetée utilisant l'IA pour révolutionner le diagnostic médical avec une précision inégalée de 98%.</p>
                <div className="tech-features">
                  <div className="feature">
                    <Shield size={16} />
                    <span>Brevet déposé</span>
                  </div>
                  <div className="feature">
                    <TrendingUp size={16} />
                    <span>3x plus rapide</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="overview-sidebar">
              <div className="card">
                <h3>Détails du Financement</h3>
                <div className="funding-details">
                  <div className="funding-item">
                    <span>Montant recherché</span>
                    <strong>{project.funding}</strong>
                  </div>
                  <div className="funding-item">
                    <span>ROI Potentiel</span>
                    <strong className="roi">{project.roiPotential}</strong>
                  </div>
                  <div className="funding-item">
                    <span>Niveau de risque</span>
                    <span className={`risk risk-${project.risk.toLowerCase()}`}>
                      {project.risk}
                    </span>
                  </div>
                </div>
              </div>

              <div className="card">
                <h3>Analyse de Marché</h3>
                <p>{project.market}</p>
                <div className="market-growth">
                  <span>Croissance annuelle: 15%</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'team' && (
          <div className="card">
            <h3>Équipe du Projet</h3>
            <p>{project.team}</p>
            <div className="team-members">
              <div className="member">
                <div className="member-avatar"></div>
                <div className="member-info">
                  <strong>Dr. Marie Lambert</strong>
                  <span>Lead Researcher - PhD IA Médicale</span>
                </div>
              </div>
              <div className="member">
                <div className="member-avatar"></div>
                <div className="member-info">
                  <strong>Prof. Jean Dubois</strong>
                  <span>Expert en Imagerie Médicale</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'financial' && (
          <div className="card">
            <h3>Analyse Financière Détaillée</h3>
            <div className="financial-metrics">
              <div className="metric">
                <span>Valuation pré-money</span>
                <strong>€8M</strong>
              </div>
              <div className="metric">
                <span>Burn rate mensuel</span>
                <strong>€45K</strong>
              </div>
              <div className="metric">
                <span>Runway actuel</span>
                <strong>18 mois</strong>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'documents' && (
          <div className="card">
            <h3>Documents Disponibles</h3>
            <div className="documents-list">
              <div className="document">
                <FileText size={20} />
                <span>Business Plan détaillé</span>
                <button className="btn small">
                  <Download size={16} />
                  Télécharger
                </button>
              </div>
              <div className="document">
                <FileText size={20} />
                <span>Rapport technique complet</span>
                <button className="btn small">
                  <Download size={16} />
                  Télécharger
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default ProjectDetail