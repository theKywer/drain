export type Person = { name: string; handle: string; avatar: string; status?: string; online?: boolean }

const photo = (id: string) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=160&h=160&q=80`
export const me: Person = { name: 'mira', handle: '@mira.wav', avatar: photo('photo-1534528741775-53994a69daeb'), status: 'тишина тоже ответ', online: true }

export const posts = [
  { id: 'p1', author: { name: 'mira', handle: '@mira.wav', avatar: me.avatar }, time: '12 мин назад', text: 'ночной город звучит тише, когда перестаёшь куда-то спешить.', image: 'https://images.unsplash.com/photo-1519608487953-e999c86e7455?auto=format&fit=crop&w=1200&q=85', imageAlt: 'Одинокие огни ночного города в тумане', likes: 18, replies: 4, tag: 'мысли' },
  { id: 'p2', author: { name: 'slow motion', handle: '@slowmotion', avatar: photo('photo-1506794778202-cad84cf45f1d') }, time: '48 мин назад', text: 'собрал маленький плейлист для тех дорог, которые не хочется заканчивать.', likes: 32, replies: 9, tag: 'музыка', track: 'after hours / side a', cover: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?auto=format&fit=crop&w=240&h=240&q=80' },
  { id: 'p3', author: { name: 'lune', handle: '@lune_elsewhere', avatar: photo('photo-1524504388940-b1c1722653e1') }, time: '2 ч назад', text: 'иногда самое важное — просто дожить до утра. и это уже достаточно.', likes: 57, replies: 12, tag: 'ночь' },
]

export const conversations = [
  { id: 'c1', person: { name: 'lune', handle: '@lune_elsewhere', avatar: photo('photo-1524504388940-b1c1722653e1'), online: true }, preview: 'я тоже оставила окно открытым. слышно дождь', time: '00:42', unread: 2 },
  { id: 'c2', person: { name: 'slow motion', handle: '@slowmotion', avatar: photo('photo-1506794778202-cad84cf45f1d') }, preview: 'отправил тебе плейлист — вторая половина особенно', time: 'вчера', unread: 0 },
  { id: 'c3', person: { name: 'саша', handle: '@sashasays', avatar: photo('photo-1531123897727-8f129e1688ce'), online: true }, preview: 'спасибо, что была рядом', time: 'вс', unread: 0 },
  { id: 'c4', person: { name: 'kuro', handle: '@kuro.exe', avatar: photo('photo-1500648767791-00dcc994a43e') }, preview: 'последний матч был близко', time: 'сб', unread: 0 },
]

export const messages = [
  { id: 'm1', from: 'them', text: 'не спишь?', time: '00:38' },
  { id: 'm2', from: 'me', text: 'пока нет. дождь за окном, хороший саундтрек', time: '00:39' },
  { id: 'm3', from: 'them', text: 'я тоже оставила окно открытым. слышно дождь', time: '00:42' },
]

export const communities = [
  { title: 'последний вагон', category: 'город / разговоры', members: '2.4k', image: 'photo-1470770841072-f978cf4d019e', description: 'для тех, кто не торопится домой' },
  { title: 'low frequency', category: 'музыка / обмен', members: '842', image: 'photo-1511379938547-c1f69419868d', description: 'делимся тем, что слушаем после полуночи' },
  { title: 'save point', category: 'игры / кооп', members: '1.8k', image: 'photo-1511512578047-dfb367046420', description: 'тихое место для одной хорошей катки' },
]

export const players = [
  { person: { name: 'kuro', handle: '@kuro.exe', avatar: photo('photo-1500648767791-00dcc994a43e'), online: true }, game: 'Hades II', detail: 'в подземном мире · 34 мин', art: 'photo-1511512578047-dfb367046420', time: '1,248 ч' },
  { person: { name: 'саша', handle: '@sashasays', avatar: photo('photo-1531123897727-8f129e1688ce'), online: true }, game: 'Stardew Valley', detail: 'в долине · 12 мин', art: 'photo-1490750967868-88aa4486c946', time: '286 ч' },
  { person: { name: 'mira', handle: '@mira.wav', avatar: me.avatar }, game: 'Disco Elysium', detail: 'играла сегодня', art: 'photo-1518709268805-4e9042af9f23', time: '96 ч' },
]

export const profilePosts = [posts[0], posts[1]]
