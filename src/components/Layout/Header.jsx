import React, { useState } from 'react'
import { Bell, Search, User } from 'lucide-react'
import NotificationsPanel from '../Notifications/NotificationsPanel'

const Header = () => {
  const [showNotifications, setShowNotifications] = useState(false)
  const [notifications, setNotifications] = useState([
    {
      id: 1,
      type: 'opportunity',
      message: 'Nouveau projet correspondant à vos critères : NeuroTech AI',
      time: 'Il y a 5 min',
      read: false,
      action: 'Voir le projet'
    },
    {
      id: 2,
      type: 'matching',
      message: 'Dr. Marie Lambert a accepté votre demande de contact',
      time: 'Il y a 1 heure',
      read: false,
      action: 'Ouvrir la discussion'
    },
    {
      id: 3,
      type: 'info',
      message: 'Webinaire "Investir dans la Deeptech" demain à 14h',
      time: 'Il y a 3 heures',
      read: true,
      action: "S'inscrire"
    },
    {
      id: 4,
      type: 'success',
      message: 'Votre investissement dans SolarFlow a été confirmé',
      time: 'Hier',
      read: true
    }
  ])

  const unreadCount = notifications.filter(n => !n.read).length

  const markAsRead = (id) => {
    setNotifications(notifications.map(notif => 
      notif.id === id ? { ...notif, read: true } : notif
    ))
  }

  const clearAll = () => {
    setNotifications(notifications.map(notif => ({ ...notif, read: true })))
  }

  return (
    <>
      <header className="header">
        <div className="header-search">
          <Search size={20} />
          <input 
            type="text" 
            placeholder="Rechercher des projets, tendances..." 
          />
        </div>
        <div className="header-actions">
          <button 
            className="icon-btn notification-btn"
            onClick={() => setShowNotifications(!showNotifications)}
          >
            <Bell size={20} />
            {unreadCount > 0 && (
              <span className="notification-badge">{unreadCount}</span>
            )}
          </button>
          <div className="user-profile">
            <User size={20} />
            <span>Investisseur</span>
          </div>
        </div>
      </header>

      <NotificationsPanel
        isOpen={showNotifications}
        onClose={() => setShowNotifications(false)}
        notifications={notifications}
        onMarkAsRead={markAsRead}
        onClearAll={clearAll}
      />
    </>
  )
}

export default Header