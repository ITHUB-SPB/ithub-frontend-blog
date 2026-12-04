import IconLink from './icon-link'
import facebook from '../../assets/facebook.svg'
import instagram from '../../assets/instagram.svg'
import twitter from '../../assets/twitter.svg'
import linkedin from '../../assets/linkedin.svg'
import './footer.css'

export default function Footer() {
  return <footer className="footer"><div className="footer__links"><IconLink label="Facebook" href="https://facebook.com"><img src={facebook} alt="" /></IconLink><IconLink label="Instagram" href="https://instagram.com"><img src={instagram} alt="" /></IconLink><IconLink label="Twitter" href="https://twitter.com"><img src={twitter} alt="" /></IconLink><IconLink label="LinkedIn" href="https://linkedin.com"><img src={linkedin} alt="" /></IconLink></div><p>Copyright &copy;2020 All rights reserved</p></footer>
}
