import React, { useState } from 'react'
import ProjectFilters from '../components/Discovery/ProjectFilters'
import ProjectGrid from '../components/Discovery/ProjectGrid'
import { mockProjects } from '../data/mockData'

const ProjectDiscovery = () => {
  const [filters, setFilters] = useState({})
  const [sortedProjects, setSortedProjects] = useState(mockProjects)

  return (
    <div className="discovery-page">
      <div className="discovery-header">
        <h1>Découverte de Projets</h1>
        <p>Trouvez les opportunités d'investissement les plus prometteuses</p>
      </div>
      
      <div className="discovery-content">
        <ProjectFilters 
          filters={filters} 
          onFiltersChange={setFilters}
          projects={mockProjects}
          onProjectsSort={setSortedProjects}
        />
        <ProjectGrid projects={sortedProjects} />
      </div>
    </div>
  )
}

export default ProjectDiscovery