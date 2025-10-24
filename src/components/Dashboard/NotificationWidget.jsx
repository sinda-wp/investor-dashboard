import React from 'react'
import { Bell, TrendingUp, Users, Calendar, ArrowRight } from 'lucide-react'

const NotificationWidget = ({ notifications, onViewAll }) => {
  const recentNotifications = notifications.slice(0, 3)

  const getNotificationIcon = (type) => {
    switch (type) {
      case 'opportunity':
        return <TrendingUp size={16} />
      case 'matching':
        return <Users size={16} />
      case 'info':
        return <Calendar size={16} />
      default:
        return <Bell size={16} />
    }
  }

  return (
    <div className="notification-widget">
      <div className="widget-header">
        <Bell size={20} />
        <h3>Notifications Récentes</h3>
      </div>
      
      <div className="notifications-list">
        {recentNotifications.length === 0 ? (
          <div className="empty-state">
            <p>Aucune notification récente</p>
          </div>
        ) : (
          recentNotifications.map(notification => (
            <div 
              key={notification.id} 
              className={`notification-preview ${!notification.read ? 'unread' : ''}`}
            >
              <div className="notification-icon">
                {getNotificationIcon(notification.type)}
              </div>
              <div className="notification-content">
                <p className="notification-text">{notification.message}</p>
                <span className="notification-time">{notification.time}</span>
              </div>
            </div>
          ))
        )}
      </div>

      {notifications.length > 3 && (
        <button className="view-all-btn" onClick={onViewAll}>
          Voir toutes les notifications
          <ArrowRight size={16} />
        </button>
      )}
    </div>
  )
}

export default NotificationWidget