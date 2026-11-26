import { useEffect, useRef } from 'react';
import { X } from 'lucide-react';
import Enso from './common/Enso';
import { links, site } from '../data/content';

/** Accessible dialog for the intro video / stage reel (placeholder until a URL is set). */
export default function VideoModal({
  open,
  onClose,
  videoUrl = site.introVideoUrl,
  label = 'Our Intro Film',
  title = 'Coming soon.',
  description = "Our introduction film is being finalised. In the meantime, we'd love to hear about your event.",
}) {
  const dialogRef = useRef(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  return (
    <dialog
      ref={dialogRef}
      className="video-modal"
      aria-label="Horizon · CT video player"
      onClose={onClose}
      onClick={(e) => e.target === dialogRef.current && onClose()}
    >
      <div className="video-modal__frame">
        <button type="button" className="video-modal__close" onClick={onClose} aria-label="Close video">
          <X size={20} strokeWidth={1.5} />
        </button>
        {videoUrl && open ? (
          <iframe
            src={videoUrl}
            title="Horizon · CT video"
            allow="autoplay; encrypted-media; picture-in-picture"
            allowFullScreen
          />
        ) : (
          <div className="video-modal__placeholder">
            <Enso className="video-modal__enso" />
            <p className="section-label"><span>{label}</span></p>
            <h2>{title}</h2>
            <p>{description}</p>
            <a className="btn btn--light" href={links.contact}>Get in Touch</a>
          </div>
        )}
      </div>
    </dialog>
  );
}
