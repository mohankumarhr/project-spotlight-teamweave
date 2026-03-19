import { Github, Linkedin, Twitter, Globe } from 'lucide-react';
import './SocialLinks.css';

interface SocialLinksProps {
  github?: string;
  linkedin?: string;
  twitter?: string;
  portfolio?: string;
}

const SocialLinks = ({ github, linkedin, twitter, portfolio }: SocialLinksProps) => {
  const links = [
    { url: github, icon: <Github size={20} />, label: 'GitHub' },
    { url: linkedin, icon: <Linkedin size={20} />, label: 'LinkedIn' },
    { url: twitter, icon: <Twitter size={20} />, label: 'Twitter' },
    { url: portfolio, icon: <Globe size={20} />, label: 'Portfolio' },
  ].filter((l) => l.url);

  return (
    <section className="social-section" id="social">
      <p className="social-label">Connect</p>
      <h2 className="social-heading">Let's Get In Touch</h2>
      <div className="social-icons">
        {links.map((link) => (
          <a
            key={link.label}
            href={link.url}
            target="_blank"
            rel="noopener noreferrer"
            className="social-icon-link"
            title={link.label}
          >
            {link.icon}
          </a>
        ))}
      </div>
      <p className="social-footer">© 2026 — Built with passion</p>
    </section>
  );
};

export default SocialLinks;
