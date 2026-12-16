import PageHeroCanvas from '@/components/PageHeroCanvas'

export default function PageHero({ eyebrow, title, description }) {
  return (
    <PageHeroCanvas className="page-hero-wrap">
      <section className="page-hero">
        {eyebrow && <p className="page-eyebrow">{eyebrow}</p>}
        <h1>{title}</h1>
        <p>{description}</p>
      </section>
    </PageHeroCanvas>
  )
}
