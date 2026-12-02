// import heroImg from '../assets/hero.png'
// import heroImg from '../assets/c316adc465a80990af3a0075303343f0d615c92a.png'
import tableImage from '../assets/1c6bbc0be719e9d93c02a87ba51308ebb0297cdf.png'
import girlImage from '../assets/44dc77996f359e2db24fc4e08bfd61cf50427139.png'
import image12 from '../assets/a5117cdca561b38768fbe6667854fc00641b25fb.png'

export type WorkItem = {
    id: number
    image: string
    title: string
    year: string
    category: string
    description: string
}

const lorem =
    'Amet minim mollit non deserunt ullamco est sit aliqua dolor do amet sint. Velit officia consequat duis enim velit mollit. Exercitation veniam consequat sunt nostrud amet.'

export const worksList: WorkItem[] = [
    {
        id: 1,
        image: tableImage,
        title: 'Designing Dashboards',
        year: '2020',
        category: 'Dashboard',
        description: lorem
    },
    {
        id: 2,
        image: girlImage,
        title: 'Vibrant Portraits of 2020',
        year: '2018',
        category: 'Illustration',
        description: lorem
    },
    {
        id: 3,
        image: image12,
        title: '36 Days of Malayalam type',
        year: '2018',
        category: 'Typography',
        description: lorem
    },
    {
        id: 4,
        image: image12,
        title: 'Components',
        year: '2018',
        category: 'Components, Design',
        description: lorem
    }
]