import React from 'react'
import { NavLink } from 'react-router-dom'
import { 
  Home, Search, Briefcase, MessageSquare, 
  BarChart3, Bell, Settings 
} from 'lucide-react'

const Sidebar = () => {
  const menuItems = [
    { path: '/', icon: Home, label: 'Tableau de Bord' },
    { path: '/discovery', icon: Search, label: 'Découverte' },
    { path: '/portfolio', icon: Briefcase, label: 'Portfolio' },
    { path: '/messaging', icon: MessageSquare, label: 'Messagerie' },
  ]

  return (
    <aside className="sidebar">
      <div className="sidebar-header">
        <h2>InnoLink Investor</h2>
      </div>
      <nav className="sidebar-nav">
        {menuItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) => 
              `nav-item ${isActive ? 'active' : ''}`
            }
          >
            <item.icon size={20} />
            <span>{item.label}</span>
          </NavLink>
        ))}
      </nav>
    </aside>
  )
}

export default Sidebar