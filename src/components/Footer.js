import { navLinks, profile } from '../data/profile';
import { ArrowUpIcon } from './Icons';
import './Footer.css';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__mark" aria-hidden="true">
          Pradeep Jadhav
        </div>

        <div className="footer__bar">
          <p className="footer__credits">
            © {new Date().getFullYear()} {profile.name}. Built with React, curiosity &amp; a
            lot of coffee.
          </p>

          <ul className="footer__nav" aria-label="Footer navigation">
            {navLinks.map((link) => (
              <li key={link.id}>
                <a href={`#${link.id}`}>{link.label}</a>
              </li>
            ))}
          </ul>

          <a href="#top" className="footer__top">
            Back to top
            <ArrowUpIcon size={15} />
          </a>
        </div>
      </div>
    </footer>
  );
}
