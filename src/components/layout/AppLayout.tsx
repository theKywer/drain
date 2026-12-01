import { Outlet, useLocation } from 'react-router-dom'
import { Sidebar } from '@/components/layout/Sidebar'
import { MobileNav } from '@/components/layout/MobileNav'
import { Icon } from '@/components/ui/Icon'

const pageNames: Record<string, string> = { '/': 'Лента', '/messages': 'Сообщения', '/communities': 'Сообщества', '/activity': 'Активность', '/profile': 'Профиль', '/settings': 'Настройки' }

export function AppLayout() {
  const location = useLocation()
  const pageName = pageNames[location.pathname] ?? 'Лента'
  return <div className="app-shell"><Sidebar /><div className="app-main">
    <header className="topbar"><span className="topbar__page">{pageName}</span><div className="topbar__actions"><button className="icon-button topbar__search" aria-label="Поиск"><Icon name="search" /></button><button className="icon-button notification-button" aria-label="Уведомления"><Icon name="bell" /><i /></button><span className="topbar__divider" /><span className="topbar__time">00:47 <span>·</span> поздний час</span></div></header>
    <main className="page-content"><Outlet /></main>
  </div><MobileNav /></div>
}
