import Post from '../ui/post/post'
import WorkCard from '../ui/work/work'
import { works } from '../ui/work/data'
import Footer from '../ui/footer/footer'
import hero from '../assets/person.png'

export default function HomePage() {
  return <main className="page">
    <section className="hero"><div><h1>Hi, I am John,<br />Creative Technologist</h1><p>Amet minim mollit non deserunt ullamco est sit aliqua dolor do amet sint. Velit officia consequat duis enim velit mollit. Exercitation veniam consequat sunt nostrud amet.</p><button className="resume">Download Resume</button></div><img src={hero} alt="John" /></section>
    <section className="posts"><div className="section-heading"><h2>Recent posts</h2><a href="#works">View all</a></div><div className="post-grid"><Post title="Making a design system from scratch" date="12 Feb 2020" /><Post title="Creating pixel perfect icons in Figma" date="12 Feb 2020" tags="Figma, Icon Design" /></div></section>
    <section id="works" className="featured"><div className="section-heading"><h2>Featured works</h2></div><div className="work-list">{works.slice(0, 3).map(work => <WorkCard key={work.id} work={work} />)}</div></section>
    <Footer />
  </main>
}
