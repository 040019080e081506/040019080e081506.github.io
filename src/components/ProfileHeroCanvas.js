import PageHeroCanvas from './PageHeroCanvas'

export default function ProfileHeroCanvas({ children, className }) {
  return <PageHeroCanvas visual="orbit" className={className}>{children}</PageHeroCanvas>
}
