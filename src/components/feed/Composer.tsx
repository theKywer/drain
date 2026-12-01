import { useState } from 'react'
import { me } from '@/data/demo'
import { Avatar } from '@/components/ui/Avatar'
import { Icon } from '@/components/ui/Icon'

export function Composer() {
  const [text, setText] = useState('')
  return <section className="composer"><Avatar src={me.avatar} name={me.name} size="md" /><div className="composer__main"><textarea aria-label="Текст публикации" value={text} onChange={(event) => setText(event.target.value)} placeholder="что у тебя на уме в этот час?" rows={2} /><div className="composer__footer"><span className="composer__hint"><Icon name="moon" size={14} /> здесь можно писать тихо</span><div><button className="icon-button composer__image" aria-label="Добавить изображение" disabled><Icon name="image" size={17} /></button><button className="button button--small" disabled={!text.trim()} onClick={() => setText('')}>Опубликовать <Icon name="arrow" size={14} /></button></div></div></div></section>
}
