import dashboard from '../../assets/work-1.png'
import portrait from '../../assets/work-2.png'
import typography from '../../assets/work-3.png'
import components from '../../assets/work-4.png'
export type Work = { id: number; title: string; year: string; tags: string; description: string; image: string }
const description = 'Amet minim mollit non deserunt ullamco est sit aliqua dolor do amet sint. Velit officia consequat duis enim velit mollit. Exercitation veniam consequat sunt nostrud amet.'
export const works: Work[] = [
  { id: 1, title: 'Designing Dashboards', year: '2020', tags: 'Dashboard', description, image: dashboard },
  { id: 2, title: 'Vibrant Portraits of 2020', year: '2018', tags: 'Illustration', description, image: portrait },
  { id: 3, title: '36 Days of Malayalam type', year: '2018', tags: 'Typography', description, image: typography },
  { id: 4, title: 'Components', year: '2018', tags: 'Components, Design', description, image: components },
]
