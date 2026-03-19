import { ChevronDown } from 'lucide-react';
import heroBg from '@/assets/hero-bg.jpg';
import './Hero.css';
import profile_image from '../assets/ProfilePhoto.png';

interface HeroProps {
  name: string;
  projectName: string;
  description: string;
  avatarUrl?: string;
}

const Hero = ({ name, projectName, description, avatarUrl }: HeroProps) => {
  return (
    <section className="hero" id="hero">
      <div className="hero-bg">
        <img src={heroBg} alt="" />
      </div>
      <div className="hero-overlay" />
      <div className="hero-content">
        <div className="hero-avatar">
          {avatarUrl ? (
            <img src={profile_image} alt={name} />
          ) : (
            <span className="hero-avatar-placeholder">{name.charAt(0)}</span>
          )}
        </div>
        <h1 className="hero-title">{name}</h1>
        <p className="hero-subtitle">Here I am explaining my project — {projectName}</p>
        <p className="hero-description">{description}</p>
      </div>
      <a href="#summary" className="hero-scroll-indicator">
        <ChevronDown size={28} />
      </a>
    </section>
  );
};

export default Hero;
