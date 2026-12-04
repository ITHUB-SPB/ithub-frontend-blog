import './work.css'
import type { Work } from '../../data/works'

export default function WorkCard({ title, year, tags, description }: Work) {
  return <article className="work-card"><div className="work-card__body"><h3>{title}</h3><div className="work-card__meta"><span>{year}</span><span>{tags}</span></div><p>{description}</p></div></article>
}
