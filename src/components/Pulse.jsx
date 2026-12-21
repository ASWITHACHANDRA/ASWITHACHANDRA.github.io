export default function Pulse() {
  return (
    <span className="relative flex h-2 w-2">
      <span className="absolute h-full w-full animate-ping rounded-full bg-accent opacity-75" />
      <span className="relative h-2 w-2 rounded-full bg-accent" />
    </span>
  )
}
