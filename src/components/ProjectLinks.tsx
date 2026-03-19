import { ExternalLink, Github } from 'lucide-react';
import './ProjectLinks.css';

interface ProjectLinksProps {
  liveUrl?: string;
  githubUrl?: string;
}

const ProjectLinks = ({ liveUrl, githubUrl }: ProjectLinksProps) => {
  return (
    <section className="project-links-section" id="links">
      <p className="project-links-label">Explore</p>
      <h2 className="project-links-heading">Check Out The Project</h2>
      <div className="project-links-buttons">
        {liveUrl && (
          <a href={liveUrl} target="_blank" rel="noopener noreferrer" className="project-link-btn primary-btn">
            <ExternalLink size={18} />
            Live Project
          </a>
        )}
        {githubUrl && (
          <a href={githubUrl} target="_blank" rel="noopener noreferrer" className="project-link-btn outline-btn">
            <Github size={18} />
            GitHub Repository
          </a>
        )}
      </div>
    </section>
  );
};

export default ProjectLinks;
