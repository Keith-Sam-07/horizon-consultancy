import { useEffect, useRef } from 'react';
import { ArrowLeft, ArrowRight, X } from 'lucide-react';
import { talks } from '../data/content';
import { SectionLabel } from './common/Typography';

export default function TopicModal({ topicIndex, onClose, onChangeIndex }) {
  const dialogRef = useRef(null);
  const open = topicIndex !== null && topicIndex >= 0 && topicIndex < talks.items.length;
  const item = open ? talks.items[topicIndex] : null;

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  if (!item) {
    return <dialog ref={dialogRef} className="site-modal topic-modal" aria-hidden="true" onClose={onClose} />;
  }

  const title = item.titleLines.join(' ');
  const count = talks.items.length;
  const prev = () => onChangeIndex((topicIndex - 1 + count) % count);
  const next = () => onChangeIndex((topicIndex + 1) % count);

  return (
    <dialog
      ref={dialogRef}
      className="site-modal topic-modal texture"
      aria-labelledby="topic-modal-title"
      onClose={onClose}
      onClick={(e) => e.target === dialogRef.current && onClose()}
    >
      <div className="topic-modal__layout">
        <button type="button" className="site-modal__close" onClick={onClose} aria-label="Close topic details">
          <X size={19} strokeWidth={1.5} />
        </button>

        <div className="topic-modal__media">
          <img src={item.image} alt={item.alt} />
        </div>

        <div className="topic-modal__body">
          <SectionLabel line={false}>{`${item.format} · ${item.duration}`}</SectionLabel>
          <h2 id="topic-modal-title" className="h2 site-modal__title">
            {title}
          </h2>
          <p className="body-text topic-modal__summary">{item.summary}</p>

          <div className="topic-modal__takeaways">
            <p className="topic-modal__subhead">Key Takeaways</p>
            <ul>
              {item.takeaways.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          </div>

          <div className="topic-modal__actions">
            <div className="topic-modal__nav">
              <button type="button" className="circle-btn" onClick={prev} aria-label="Previous talk">
                <ArrowLeft size={15} strokeWidth={1.4} />
              </button>
              <span className="topic-modal__counter" aria-live="polite">
                {topicIndex + 1} / {count}
              </span>
              <button type="button" className="circle-btn" onClick={next} aria-label="Next talk">
                <ArrowRight size={15} strokeWidth={1.4} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </dialog>
  );
}
