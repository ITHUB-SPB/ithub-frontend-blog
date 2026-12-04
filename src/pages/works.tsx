import WorkCard from '../ui/work/work'
import { works } from '../ui/work/data'
import Footer from '../ui/footer/footer'
export default function WorksPage() { return <main className="page works-page"><h1>Work</h1><div className="work-list">{works.map(work => <WorkCard key={work.id} work={work} />)}</div><Footer /></main> }
