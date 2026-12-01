import { NavLink } from 'react-router-dom'
import { Icon, type IconName } from '@/components/ui/Icon'

const links: { to: string; label: string; icon: IconName; end?: boolean }[] = [
  { to: '/', label: 'Лента', icon: 'home', end: true }, { to: '/messages', label: 'Чаты', icon: 'message' },
  { to: '/communities', label: 'Места', icon: 'users' }, { to: '/activity', label: 'Игры', icon: 'game' }, { to: '/profile', label: 'Я', icon: 'user' },
]

export function MobileNav() {
  return <nav className="mobile-nav" aria-label="Мобильная навигация">{links.map(({ to, label, icon, end }) => <NavLink key={to} to={to} end={end} className={({ isActive }) => `mobile-nav__item${isActive ? ' is-active' : ''}`}><Icon name={icon} size={19} /><span>{label}</span></NavLink>)}</nav>
}
