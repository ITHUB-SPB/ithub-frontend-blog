import type { Work } from './data'
import './work.css'
export default function WorkCard({ work }: { work: Work }) {
  return <article className="work-card"><img className="work-card__image" src={work.image} alt="" /><div className="work-card__body"><h3>{work.title}</h3><div className="work-card__meta"><span>{work.year}</span><span>{work.tags}</span></div><p>{work.description}</p></div></article>
}
