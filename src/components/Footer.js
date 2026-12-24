import { Container } from 'uireload/components/container';
import { Link } from 'uireload/components/link';
import { Text } from 'uireload/components/text';
import { navLinks, profile } from '../data/profile';
import { ArrowUpIcon } from './Icons';
import './Footer.css';

export default function Footer() {
  return (
    <footer className="footer">
      <Container>
        <div className="footer__mark" aria-hidden="true">
          Pradeep Jadhav
        </div>

        <div className="footer__bar">
          <Text className="footer__credits">
            © {new Date().getFullYear()} {profile.name}. Built with React, curiosity &amp; a
            lot of coffee.
          </Text>

          <ul className="footer__nav" aria-label="Footer navigation">
            {navLinks.map((link) => (
              <li key={link.id}>
                <Link href={`#${link.id}`}>{link.label}</Link>
              </li>
            ))}
          </ul>

          <Link href="#top" className="footer__top">
            Back to top
            <ArrowUpIcon size="15px" />
          </Link>
        </div>
      </Container>
    </footer>
  );
}
