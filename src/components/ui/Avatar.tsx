type AvatarProps = { src: string; name: string; size?: 'sm' | 'md' | 'lg' | 'xl'; online?: boolean; className?: string }

export function Avatar({ src, name, size = 'md', online = false, className = '' }: AvatarProps) {
  return <span className={`avatar avatar--${size} ${className}`}>
    <img src={src} alt={name} />
    {online && <i className="avatar__presence" aria-label="в сети" />}
  </span>
}
