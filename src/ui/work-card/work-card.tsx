import './work-card.css'

export type WorkCardProps = {
    image: string
    title: string
    year: string
    category: string
    description: string
}

export default function WorkCard(props: WorkCardProps) {
    return (
        <article className="work-card">
            <img className="work-card__img" src={props.image} alt={props.title} />
            <div className="work-card__info">
                <h3 className="work-card__title">{props.title}</h3>
                <div className="work-card__meta">
                    <span className="work-card__year">{props.year}</span>
                    <span className="work-card__category">{props.category}</span>
                </div>
                <p className="work-card__desc">{props.description}</p>
            </div>
        </article>
    )
}