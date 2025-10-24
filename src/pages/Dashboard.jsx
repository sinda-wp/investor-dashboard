import React, { useState } from 'react'
import KPICards from '../components/Dashboard/KPICards'
import OpportunityCards from '../components/Dashboard/OpportunityCards'
import CalendarWidget from '../components/Dashboard/CalendarWidget'
import AlertFeed from '../components/Dashboard/AlertFeed'
import NotificationWidget from '../components/Dashboard/NotificationWidget'

const Dashboard = () => {
  const [notifications] = useState([
    {
      id: 1,
      type: 'opportunity',
      message: 'Nouveau projet IA médicale correspondant à vos critères',
      time: 'Il y a 5 min',
      read: false
    },
    {
      id: 2,
      type: 'matching',
      message: '3 nouveaux chercheurs dans vos domaines d\'intérêt',
      time: 'Il y a 2 heures',
      read: false
    },
    {
      id: 3,
      type: 'info',
      message: 'Rapport trimestriel disponible',
      time: 'Hier',
      read: true
    }
  ])

  return (
    <div className="dashboard">
      <h1>Tableau de Bord Investisseur</h1>
      <KPICards />
      
      <div className="dashboard-grid">
        <div className="dashboard-main">
          <OpportunityCards />
        </div>
        <div className="dashboard-sidebar">
          <NotificationWidget notifications={notifications} />
          <CalendarWidget />
          <AlertFeed />
        </div>
      </div>
    </div>
  )
}

export default Dashboard