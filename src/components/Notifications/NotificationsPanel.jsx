import React from 'react'
import { Bell, X, CheckCircle, AlertTriangle, Info, TrendingUp, Users, Zap } from 'lucide-react'

const NotificationsPanel = ({ isOpen, onClose, notifications, onMarkAsRead, onClearAll }) => {
  if (!isOpen) return null

  const getNotificationIcon = (type) => {
    switch (type) {
      case 'success':
        return <CheckCircle size={20} className="text-green-500" />
      case 'warning':
        return <AlertTriangle size={20} className="text-yellow-500" />
      case 'info':
        return <Info size={20} className="text-blue-500" />
      case 'opportunity':
        return <TrendingUp size={20} className="text-purple-500" />
      case 'matching':
        return <Users size={20} className="text-indigo-500" />
      default:
        return <Zap size={20} className="text-gray-500" />
    }
  }

  const getNotificationColor = (type) => {
    switch (type) {
      case 'success':
        return 'bg-green-50 border-green-200'
      case 'warning':
        return 'bg-yellow-50 border-yellow-200'
      case 'info':
        return 'bg-blue-50 border-blue-200'
      case 'opportunity':
        return 'bg-purple-50 border-purple-200'
      case 'matching':
        return 'bg-indigo-50 border-indigo-200'
      default:
        return 'bg-gray-50 border-gray-200'
    }
  }

  return (
    <div className="notifications-panel">
      <div className="notifications-header">
        <div className="notifications-title">
          <Bell size={20} />
          <h3>Notifications</h3>
          {notifications.filter(n => !n.read).length > 0 && (
            <span className="unread-count">
              {notifications.filter(n => !n.read).length}
            </span>
          )}
        </div>
        <div className="notifications-actions">
          {notifications.length > 0 && (
            <button 
              className="clear-all-btn"
              onClick={onClearAll}
            >
              Tout marquer comme lu
            </button>
          )}
          <button 
            className="close-btn"
            onClick={onClose}
          >
            <X size={20} />
          </button>
        </div>
      </div>

      <div className="notifications-list">
        {notifications.length === 0 ? (
          <div className="empty-notifications">
            <Bell size={48} className="empty-icon" />
            <h4>Aucune notification</h4>
            <p>Vous serez notifié des nouvelles activités</p>
          </div>
        ) : (
          notifications.map(notification => (
            <div
              key={notification.id}
              className={`notification-item ${getNotificationColor(notification.type)} ${!notification.read ? 'unread' : ''}`}
              onClick={() => !notification.read && onMarkAsRead(notification.id)}
            >
              <div className="notification-icon">
                {getNotificationIcon(notification.type)}
              </div>
              <div className="notification-content">
                <p className="notification-message">{notification.message}</p>
                <span className="notification-time">{notification.time}</span>
                {notification.action && (
                  <button className="notification-action">
                    {notification.action}
                  </button>
                )}
              </div>
              {!notification.read && <div className="unread-dot"></div>}
            </div>
          ))
        )}
      </div>
    </div>
  )
}

export default NotificationsPanel