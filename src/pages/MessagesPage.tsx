import { useState } from 'react'
import { Avatar } from '@/components/ui/Avatar'
import { Icon } from '@/components/ui/Icon'
import { conversations, messages } from '@/data/demo'

export function MessagesPage() {
  const [selected, setSelected] = useState(conversations[0])
  return <div className="page-wrap messages-page"><div className="page-heading page-heading--compact"><div><span className="eyebrow">ТВОИ ЛЮДИ</span><h1>Сообщения</h1><p>Разговоры, которые можно продолжить.</p></div><button className="button button--icon" aria-label="Новое сообщение"><Icon name="edit" size={17} /></button></div>
    <div className="messages-panel"><aside className="conversation-list"><div className="conversation-list__search"><Icon name="search" size={16} /><span>Найти разговор</span><kbd>⌘ K</kbd></div>{conversations.map((conversation) => <button key={conversation.id} className={`conversation${selected.id === conversation.id ? ' is-selected' : ''}`} onClick={() => setSelected(conversation)}><Avatar src={conversation.person.avatar} name={conversation.person.name} size="md" online={conversation.person.online} /><span className="conversation__copy"><strong>{conversation.person.name}</strong><small>{conversation.preview}</small></span><span className="conversation__meta"><small>{conversation.time}</small>{conversation.unread > 0 && <i>{conversation.unread}</i>}</span></button>)}</aside>
      <section className="chat-panel"><header className="chat-header"><Avatar src={selected.person.avatar} name={selected.person.name} size="sm" online={selected.person.online} /><div><strong>{selected.person.name}</strong><small>{selected.person.online ? 'сейчас здесь' : selected.person.handle}</small></div><button className="icon-button" aria-label="Ещё"><Icon name="more" /></button></header><div className="chat-history"><div className="chat-date">сегодня, поздний час</div><div className="chat-context"><span>✳</span><p>Этот разговор — маленькое место для вас двоих.</p></div>{messages.map((message) => <div key={message.id} className={`message-bubble message-bubble--${message.from}`}><p>{message.text}</p><span>{message.time}</span></div>)}</div><form className="chat-compose" onSubmit={(event) => event.preventDefault()}><button type="button" className="icon-button" aria-label="Добавить вложение" disabled><Icon name="plus" /></button><input placeholder="Написать сообщение…" aria-label="Написать сообщение" /><button type="submit" className="chat-compose__send" aria-label="Отправить"><Icon name="send" size={17} /></button></form></section>
    </div>
  </div>
}
