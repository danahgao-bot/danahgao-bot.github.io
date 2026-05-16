type Props = {
  name: string
  className?: string
}

export function MaterialIcon({ name, className }: Props) {
  return (
    <span className={`material-symbols-outlined ${className ?? ''}`} aria-hidden>
      {name}
    </span>
  )
}
