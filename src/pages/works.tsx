import { worksList } from "../data/works"
import Footer from "../ui/footer/footer"
import WorkCard from "../ui/work-card/work-card"

export default function WorksPage() {
    return (
        <>
            <main>
                <h1>Work</h1>
                <div>
                    {worksList.map((work) => (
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
            </main>
            <Footer />
        </>
    )
}