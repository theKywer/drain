import { Avatar } from '@/components/ui/Avatar'
import { Icon } from '@/components/ui/Icon'
import type { posts } from '@/data/demo'

type Post = (typeof posts)[number]

export function PostCard({ post }: { post: Post }) {
  return <article className="post-card">
    <div className="post-card__header"><Avatar src={post.author.avatar} name={post.author.name} size="md" /><div className="post-card__identity"><strong>{post.author.name}</strong><span>{post.author.handle}<i>·</i>{post.time}</span></div><button className="icon-button post-card__more" aria-label="Ещё"><Icon name="more" /></button></div>
    <div className="post-card__body"><p>{post.text}</p>{post.image && <img className="post-card__image" src={post.image} alt={post.imageAlt} loading="lazy" />}{post.track && <div className="track-card"><img src={post.cover} alt="" /><button className="track-card__play" aria-label="Воспроизвести"><span>▶</span></button><div className="track-card__copy"><small>СЕЙЧАС СЛУШАЮТ</small><strong>{post.track}</strong><span>ночная подборка · 42 мин</span></div><span className="track-card__wave">▂▅▃▇▅▂▆▃▅▇▂▅▃▆</span></div>}</div>
    <div className="post-card__footer"><div className="post-card__actions"><button className="post-action"><Icon name="heart" size={17} /><span>{post.likes}</span></button><button className="post-action"><Icon name="reply" size={17} /><span>{post.replies}</span></button></div><span className="post-tag">#{post.tag}</span></div>
  </article>
}
