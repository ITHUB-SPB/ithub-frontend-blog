import { worksList } from '../../data/works'
import WorkCard from '../work-card/work-card'
import './featured-works.css'

export default function FeaturedWorks() {
    const featured = worksList.slice(0, 3)

    return (
        <section className="featured-works">
            <h2>Featured works</h2>
            <div className="featured-works__list">
                {featured.map((work) => (
                    <WorkCard
                        key={work.id}
                        image={work.image}
                        title={work.title}
                        year={work.year}
                        category={work.category}
                        description={work.description}
                    />
                ))}
            </div>
        </section>
    )
}