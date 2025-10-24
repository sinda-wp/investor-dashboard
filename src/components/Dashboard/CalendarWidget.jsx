import React from 'react'
import { Calendar, Clock, Users } from 'lucide-react'

const CalendarWidget = () => {
  const events = [
    {
      id: 1,
      title: "Pitch Session - CleanTech",
      date: "15 Mars",
      time: "14:00",
      type: "pitch"
    },
    {
      id: 2,
      title: "Webinaire: IA en Santé",
      date: "18 Mars",
      time: "11:00",
      type: "webinar"
    },
    {
      id: 3,
      title: "Rencontre B2B - Biotech",
      date: "22 Mars",
      time: "16:30",
      type: "networking"
    }
  ]

  const getEventIcon = (type) => {
    switch (type) {
      case 'pitch': return <Users size={16} />
      case 'webinar': return <Clock size={16} />
      default: return <Calendar size={16} />
    }
  }

  return (
    <div className="calendar-widget">
      <div className="widget-header">
        <Calendar size={20} />
        <h3>Calendrier des Événements</h3>
      </div>
      <div className="events-list">
        {events.map(event => (
          <div key={event.id} className="event-item">
            <div className="event-icon">
              {getEventIcon(event.type)}
            </div>
            <div className="event-info">
              <strong>{event.title}</strong>
              <span>{event.date} • {event.time}</span>
            </div>
          </div>
        ))}
      </div>
      <button className="view-all-btn">
        Voir tout le calendrier
      </button>
    </div>
  )
}

export default CalendarWidget