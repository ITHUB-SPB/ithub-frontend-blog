import styles from './nav.module.css'
type PageName = 'home' | 'works'
type NavProps = { active: PageName, setPage: (name: PageName) => void }
export default function Nav({ active, setPage }: NavProps) {
  const link = (page: PageName) => `${styles.link} ${active === page ? styles.active : ''}`
  return <nav className={styles.nav} aria-label="Main navigation"><ul className={styles.list}><li><button className={link('home')} onClick={() => setPage('home')}>Home</button></li><li><button className={link('works')} onClick={() => setPage('works')}>Works</button></li></ul></nav>
}
