export default function Logo({ size = 'md', white = false }) {
  return (
    <img
      src="/logo.png"
      alt="NOVA — La voix des jeunes"
      className={`logo-img logo-img-${size}${white ? ' logo-img-white' : ''}`}
    />
  )
}
