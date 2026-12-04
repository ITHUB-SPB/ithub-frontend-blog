import WorkCard from "../ui/work/work"
import Footer from "../ui/footer/footer"
import { works } from "../data/works"

export default function HomePage() {
    return (
        <>
            <main className="home">
                <section className="hero">
                    <div className="hero__copy">
                        <h1>Hi, I am John,<br />Creative Technologist</h1>
                        <p>Amet minim mollit non deserunt ullamco est sit aliqua dolor do amet sint. Velit officia consequat duis enim velit mollit.</p>
                        <button className="resume">Download Resume</button>
                    </div>
                </section>
                <section className="featured">
                    <div className="section-heading"><h2>Featured works</h2><a href="#works">View all</a></div>
                    <div className="works-grid">{works.slice(0, 3).map(work => <WorkCard key={work.id} {...work} />)}</div>
                </section>
            </main>
            <Footer />
        </>
    )
}
