import './ProjectSummary.css';

interface Highlight {
  value: string;
  label: string;
}

interface ProjectSummaryProps {
  description: string;
  highlights?: Highlight[];
}

const ProjectSummary = ({ description, highlights }: ProjectSummaryProps) => {
  return (
    <section className="project-summary" id="summary">
      <p className="project-summary-label">Project Summary</p>
      <h2 className="project-summary-heading">What This Project Is About</h2>
      <p className="project-summary-text">{description}</p>
      {highlights && highlights.length > 0 && (
        <div className="project-summary-highlights">
          {highlights.map((h, i) => (
            <div className="highlight-card" key={i}>
              <div className="highlight-card-value">{h.value}</div>
              <div className="highlight-card-label">{h.label}</div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
};

export default ProjectSummary;
