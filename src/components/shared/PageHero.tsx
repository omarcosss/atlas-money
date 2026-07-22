interface PageHeroProps {
  title: string
  subtitle: string
}

export function PageHero({ title, subtitle }: PageHeroProps) {
  return (
    <>
      <h1>
        {title}
      </h1>
      <p>{subtitle}</p>
    </>
  )
}