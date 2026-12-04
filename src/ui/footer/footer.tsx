import './footer.css'
function SocialLink({ icon, label }: { icon: string; label: string }) { return <a className="social-link" href="#" aria-label={label}><svg><use href={`/icons.svg#${icon}`} /></svg></a> }
export default function Footer(){return <footer><div className="socials"><SocialLink icon="github-icon" label="GitHub"/><SocialLink icon="x-icon" label="X"/><SocialLink icon="bluesky-icon" label="Bluesky"/><SocialLink icon="discord-icon" label="Discord"/></div><p>Copyright ©2020 All rights reserved</p></footer>}
