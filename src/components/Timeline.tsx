import './Timeline.css';

export interface TimelineItem {
  title: string;
  date?: string;
  description: string;
}

interface TimelineProps {
  items: TimelineItem[];
}

const Timeline = ({ items }: TimelineProps) => {
  return (
    <section className="timeline-section" id="timeline">
      <p className="timeline-label">Journey</p>
      <h2 className="timeline-heading">Project Timeline</h2>
      <div className="timeline">
        {items.map((item, i) => (
          <div className="timeline-item" key={i}>
            <div className="timeline-dot" />
            <h3 className="timeline-item-title">{item.title}</h3>
            {item.date && <p className="timeline-item-date">{item.date}</p>}
            <p className="timeline-item-description">{item.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Timeline;
