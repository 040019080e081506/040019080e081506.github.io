import PageHeroCanvas from '@/components/PageHeroCanvas'

export default function PageHero({ eyebrow, title, description, visual }) {
  return (
    <PageHeroCanvas visual={visual} className="page-hero-wrap">
      <section className="page-hero">
        {eyebrow && <p className="page-eyebrow">{eyebrow}</p>}
        <h1>{title}</h1>
        <p>{description}</p>
      </section>
    </PageHeroCanvas>
  )
}
