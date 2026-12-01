import { NavLink } from 'react-router-dom'
import { me } from '@/data/demo'
import { Avatar } from '@/components/ui/Avatar'
import { Icon, type IconName } from '@/components/ui/Icon'

const links: { to: string; label: string; icon: IconName; end?: boolean; badge?: string }[] = [
  { to: '/', label: 'Главная', icon: 'home', end: true },
  { to: '/messages', label: 'Сообщения', icon: 'message', badge: '2' },
  { to: '/communities', label: 'Сообщества', icon: 'users' },
  { to: '/activity', label: 'Активность', icon: 'game' },
]

export function Sidebar() {
  return <aside className="sidebar">
    <NavLink to="/" className="brand"><span className="brand__mark">d.</span><span className="brand__copy"><strong>drain.</strong><small>после полуночи.</small></span></NavLink>
    <div className="sidebar__section-label">пространство</div>
    <nav className="nav-list" aria-label="Основная навигация">
      {links.map(({ to, label, icon, end, badge }) => <NavLink key={to} to={to} end={end} className={({ isActive }) => `nav-item${isActive ? ' is-active' : ''}`}>
        <Icon name={icon} size={18} /><span>{label}</span>{badge && <small className="nav-badge">{badge}</small>}
      </NavLink>)}
    </nav>
    <div className="sidebar__divider" />
    <div className="sidebar__section-label">твоё место</div>
    <NavLink to="/profile" className={({ isActive }) => `nav-item${isActive ? ' is-active' : ''}`}><Icon name="user" size={18} /><span>Профиль</span></NavLink>
    <NavLink to="/settings" className={({ isActive }) => `nav-item${isActive ? ' is-active' : ''}`}><Icon name="settings" size={18} /><span>Настройки</span></NavLink>
    <div className="sidebar__bottom">
      <div className="weather-note"><span className="weather-note__moon"><Icon name="moon" size={17} /></span><div><span>снаружи дождь</span><small>+8° · город спит</small></div><span className="weather-note__dots">···</span></div>
      <NavLink to="/profile" className="account-card"><Avatar src={me.avatar} name={me.name} size="md" online /><span className="account-card__copy"><strong>{me.name}</strong><small>{me.handle}</small></span><Icon name="more" size={18} /></NavLink>
    </div>
  </aside>
}
