import React from 'react'
import { Bell, TrendingUp, Users, Zap } from 'lucide-react'
import { mockAlerts } from '../../data/mockData'

const AlertFeed = () => {
  const getAlertIcon = (type) => {
    switch (type) {
      case 'opportunity': return <Zap size={16} />
      case 'trend': return <TrendingUp size={16} />
      default: return <Bell size={16} />
    }
  }

  return (
    <div className="alert-feed">
      <div className="widget-header">
        <Bell size={20} />
        <h3>Alertes Récentes</h3>
      </div>
      <div className="alerts-list">
        {mockAlerts.map(alert => (
          <div key={alert.id} className={`alert-item ${alert.priority}`}>
            <div className="alert-icon">
              {getAlertIcon(alert.type)}
            </div>
            <div className="alert-content">
              <p>{alert.message}</p>
              <span className="alert-time">{alert.time}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default AlertFeed