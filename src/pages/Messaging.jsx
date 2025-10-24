import React, { useState } from 'react'
import { Search, Send, Paperclip } from 'lucide-react'

const Messaging = () => {
  const [activeConversation, setActiveConversation] = useState(1)
  const [message, setMessage] = useState('')

  const conversations = [
    {
      id: 1,
      name: "Dr. Marie Lambert - NeuroTech AI",
      lastMessage: "Merci pour votre intérêt! Je vous envoie le business plan.",
      time: "10:30",
      unread: false
    },
    {
      id: 2,
      name: "Équipe SolarFlow",
      lastMessage: "Nous sommes disponibles pour une réunion la semaine prochaine",
      time: "Hier",
      unread: true
    },
    {
      id: 3,
      name: "Prof. Jean Dubois - Biocapteurs",
      lastMessage: "Les tests préliminaires sont très encourageants",
      time: "15/03",
      unread: false
    }
  ]

  const messages = {
    1: [
      { id: 1, text: "Bonjour, je suis intéressé par votre projet NeuroTech AI.", sender: 'me', time: '10:15' },
      { id: 2, text: "Merci pour votre intérêt! Je vous envoie le business plan.", sender: 'them', time: '10:30' }
    ],
    2: [
      { id: 1, text: "Votre technologie solaire m'intéresse beaucoup.", sender: 'me', time: '15:20' },
      { id: 2, text: "Nous sommes disponibles pour une réunion la semaine prochaine", sender: 'them', time: '16:45' }
    ],
    3: [
      { id: 1, text: "J'ai étudié votre projet de biocapteurs et je trouve l'approche innovante.", sender: 'me', time: '09:30' },
      { id: 2, text: "Merci ! Les tests préliminaires sont très encourageants.", sender: 'them', time: '14:20' }
    ]
  }

  const sendMessage = (e) => {
    e.preventDefault()
    if (!message.trim()) return
    // Logique d'envoi de message
    setMessage('')
  }

  const currentConversation = conversations.find(c => c.id === activeConversation)

  return (
    <div className="messaging-page">
      <div className="messaging-header">
        <h1>Messagerie</h1>
        <p>Communiquez de manière sécurisée avec les porteurs de projet</p>
      </div>

      <div className="messaging-container">
        {/* Liste des conversations */}
        <div className="conversations-list">
          <div className="conversations-search">
            <Search size={20} />
            <input type="text" placeholder="Rechercher une conversation..." />
          </div>

          <div className="conversations">
            {conversations.map(conv => (
              <div
                key={conv.id}
                className={`conversation ${activeConversation === conv.id ? 'active' : ''} ${conv.unread ? 'unread' : ''}`}
                onClick={() => setActiveConversation(conv.id)}
              >
                <div className="conversation-avatar">
                  {conv.name.split(' ').map(n => n[0]).join('').slice(0, 2)}
                </div>
                <div className="conversation-info">
                  <div className="conversation-header">
                    <strong>{conv.name}</strong>
                    <span className="time">{conv.time}</span>
                  </div>
                  <p className="last-message">{conv.lastMessage}</p>
                </div>
                {conv.unread && <div className="unread-dot"></div>}
              </div>
            ))}
          </div>
        </div>

        {/* Zone de discussion */}
        <div className="chat-area">
          {currentConversation ? (
            <>
              <div className="chat-header">
                <div className="chat-partner">
                  <div className="partner-avatar">
                    {currentConversation.name.split(' ').map(n => n[0]).join('').slice(0, 2)}
                  </div>
                  <div>
                    <strong>{currentConversation.name}</strong>
                    <span className="partner-status">En ligne</span>
                  </div>
                </div>
              </div>

              <div className="messages-container">
                {messages[activeConversation]?.map(msg => (
                  <div key={msg.id} className={`message ${msg.sender}`}>
                    <div className="message-bubble">
                      <p>{msg.text}</p>
                      <span className="message-time">{msg.time}</span>
                    </div>
                  </div>
                ))}
              </div>

              <form className="message-input" onSubmit={sendMessage}>
                <button type="button" className="attach-btn">
                  <Paperclip size={20} />
                </button>
                <input
                  type="text"
                  placeholder="Tapez votre message..."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                />
                <button type="submit" className="send-btn" disabled={!message.trim()}>
                  <Send size={20} />
                </button>
              </form>
            </>
          ) : (
            <div className="empty-chat">
              <div className="empty-icon">💬</div>
              <h3>Sélectionnez une conversation</h3>
              <p>Choisissez une conversation dans la liste pour commencer à discuter</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default Messaging