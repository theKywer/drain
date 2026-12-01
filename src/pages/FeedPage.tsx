import { useState } from 'react'
import { Composer } from '@/components/feed/Composer'
import { PostCard } from '@/components/feed/PostCard'
import { FeedRail } from '@/components/feed/FeedRail'
import { posts } from '@/data/demo'

export function FeedPage() {
  const [filter, setFilter] = useState<'Для тебя' | 'Подписки'>('Для тебя')
  return <div className="feed-layout"><div className="feed-column"><div className="page-heading"><div><span className="eyebrow">ВТОРНИК, 1 ДЕКАБРЯ</span><h1>Хорошего <em>позднего</em> часа.</h1><p>Немного тишины в общем потоке.</p></div><button className="button button--icon" aria-label="Создать публикацию"><span>+</span></button></div>
    <div className="feed-tabs" role="tablist" aria-label="Сортировка ленты">{(['Для тебя', 'Подписки'] as const).map((item) => <button key={item} role="tab" aria-selected={filter === item} className={filter === item ? 'is-active' : ''} onClick={() => setFilter(item)}>{item}</button>)}<span className="feed-tabs__note">обновлено недавно</span></div>
    <Composer /><div className="post-list">{posts.map((post) => <PostCard key={post.id} post={post} />)}</div><div className="feed-end"><span /> ты дочитал до этого часа <span /></div>
  </div><FeedRail /></div>
}
