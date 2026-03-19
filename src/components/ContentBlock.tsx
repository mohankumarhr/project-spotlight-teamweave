import { useState } from 'react';
import { X } from 'lucide-react';
import './ContentBlock.css';
import ERDiagram from '../assets/ERDiagram.png';
import Architecture from '../assets/Architecture.png';

export interface ContentBlockData {
  heading: string;
  subheading?: string;
  text: string;
  imageUrl?: string;
  bulletPoints?: string[];
}

const images = {
  'ER Diagram': ERDiagram,
  'Architecture': Architecture,
};


interface ContentBlockListProps {
  blocks: ContentBlockData[];
}

const BlockModal = ({ block, index, onClose }: { block: ContentBlockData; index: number; onClose: () => void }) => {
  return (
    <div className="block-modal-overlay" onClick={onClose}>
      <div className='block-modal-wrapper'>
        <button className="block-modal-close" onClick={onClose}><X size={18} /></button>
        <div className="block-modal" onClick={(e) => e.stopPropagation()}>
          {block.imageUrl && (
            <div className="block-modal-image">
              <img src={images[block.imageUrl]} alt={block.heading} />
            </div>
          )}
          <div className="block-modal-body">
            <p className="block-modal-number">Block {String(index + 1).padStart(2, '0')}</p>
            <h3 className="block-modal-title">{block.heading}</h3>
            {block.subheading && <p className="block-modal-subtitle">{block.subheading}</p>}
            <p className="block-modal-text">{block.text}</p>
            {block.bulletPoints && block.bulletPoints.length > 0 && (
              <ul className="block-modal-list">
                {block.bulletPoints.map((point, i) => (
                  <li key={i}>{point}</li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

const ContentBlockList = ({ blocks }: ContentBlockListProps) => {
  const [activeBlock, setActiveBlock] = useState<number | null>(null);

  return (
    <section className="content-blocks" id="blocks">
      <p className="content-blocks-label">Deep Dive</p>
      <h2 className="content-blocks-heading">Project Explained</h2>
      <div className="content-blocks-grid">
        {blocks.map((block, index) => (
          <div className="content-block-card" key={index} onClick={() => setActiveBlock(index)}>
            <span className="content-block-card-number">Block {String(index + 1).padStart(2, '0')}</span>
            <h3 className="content-block-card-title">{block.heading}</h3>
            {block.subheading && <p className="content-block-card-sub">{block.subheading}</p>}
          </div>
        ))}
      </div>
      {activeBlock !== null && (
        <BlockModal block={blocks[activeBlock]} index={activeBlock} onClose={() => setActiveBlock(null)} />
      )}
    </section>
  );
};

export default ContentBlockList;
