import { useEffect, useRef, useState } from 'react';
import { ExternalLink, X } from 'lucide-react';

export function CertificatePreview({ title, image, imageAlt, pdf, buttonLabel = 'Preview certificate' }: { title: string; image?: string; imageAlt?: string; pdf?: string; buttonLabel?: string }) {
  const [open, setOpen] = useState(false);
  const [imageUnavailable, setImageUnavailable] = useState(false);
  const closeButton = useRef<HTMLButtonElement>(null);
  const opener = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    closeButton.current?.focus();
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') { event.preventDefault(); setOpen(false); }
      if (event.key === 'Tab') {
        const controls = Array.from(document.querySelectorAll<HTMLElement>('.certificate-preview-dialog button, .certificate-preview-dialog a'));
        const first = controls[0];
        const last = controls[controls.length - 1];
        if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last?.focus(); }
        else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first?.focus(); }
      }
    };
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      opener.current?.focus();
    };
  }, [open]);

  if (!image && !pdf) return null;
  return <>
    <button ref={opener} className="certificate-preview-trigger" type="button" onClick={() => setOpen(true)}>{buttonLabel}</button>
    {open && <div className="project-image-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget) setOpen(false); }}><section className="certificate-preview-dialog" role="dialog" aria-modal="true" aria-label={`Certificate preview: ${title}`} tabIndex={-1}><header><h3>{title}</h3><button ref={closeButton} type="button" className="gallery-close-button" onClick={() => setOpen(false)} aria-label="Close certificate preview"><X size={20} /></button></header>{image && !imageUnavailable ? <img src={image} alt={imageAlt ?? `${title} certificate`} onError={() => setImageUnavailable(true)} /> : pdf ? <iframe title={`${title} PDF certificate`} src={pdf} /> : <p role="status">Certificate preview is unavailable.</p>}{pdf && <a href={pdf} target="_blank" rel="noopener noreferrer">Open PDF in a new tab <ExternalLink size={14} /></a>}</section></div>}
  </>;
}
