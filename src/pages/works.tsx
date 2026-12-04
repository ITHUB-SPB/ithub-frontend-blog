import WorkCard from "../ui/work/work"
import Footer from "../ui/footer/footer"
import { works } from "../data/works"

export default function WorksPage() {
    return <><main className="works-page"><h1>Work</h1><div className="works-list">{works.map(work => <WorkCard key={work.id} {...work} />)}</div></main><Footer /></>
}
