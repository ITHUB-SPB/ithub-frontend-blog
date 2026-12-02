import heroImg from '../../assets/c316adc465a80990af3a0075303343f0d615c92a.png'
import './header.css'

export default function Header() {
    return (
        <header className="header">
            <div className="header__content">
                <h1>Hi, I am John, Creative Technologist</h1>
                <p>
                    Amet minim mollit non deserunt ullamco est sit aliqua dolor do amet sint. Velit officia consequat duis enim velit mollit. Exercitation veniam consequat sunt nostrud amet.
                </p>
                <button className="header__btn">Download Resume</button>
            </div>
            <img className="header__img" src={heroImg} alt="John" />
        </header>
    )
}