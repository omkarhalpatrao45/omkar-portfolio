import { useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, Maximize2, X } from 'lucide-react';
import type { ProjectImage } from '../../types';

export function ProjectGallery({ images, projectTitle }: { images: ProjectImage[]; projectTitle: string }) {
  const [unavailable, setUnavailable] = useState<string[]>([]);
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [fullscreen, setFullscreen] = useState(false);
  const closeButton = useRef<HTMLButtonElement>(null);
  const opener = useRef<HTMLButtonElement>(null);
  const availableImages = images.filter((image) => !unavailable.includes(image.src));
  const currentIndex = Math.max(0, Math.min(selectedIndex, availableImages.length - 1));
  const activeImage = availableImages[currentIndex];

  const markUnavailable = (src: string) => setUnavailable((current) => current.includes(src) ? current : [...current, src]);
  const move = (direction: number) => setSelectedIndex((current) => ((current % availableImages.length) + availableImages.length + direction) % availableImages.length);

  useEffect(() => {
    if (!fullscreen) return;
    closeButton.current?.focus();
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') { event.preventDefault(); setFullscreen(false); }
      if (event.key === 'ArrowLeft') { event.preventDefault(); move(-1); }
      if (event.key === 'ArrowRight') { event.preventDefault(); move(1); }
      if (event.key === 'Tab') {
        const focusable = Array.from(document.querySelectorAll<HTMLElement>('.project-image-dialog button:not(:disabled)'));
        const first = focusable[0];
        const last = focusable.at(-1);
        if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last?.focus(); }
        else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first?.focus(); }
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      opener.current?.focus();
    };
  }, [fullscreen, availableImages.length]);

  if (!activeImage) return null;
  const imageAttributes = (image: ProjectImage) => ({ width: image.width, height: image.height, onError: () => markUnavailable(image.src) });

  return <div className="project-gallery" aria-label={`${projectTitle} image gallery`}>
    <figure className="project-gallery-main">
      <img src={activeImage.src} alt={activeImage.alt} loading="lazy" decoding="async" {...imageAttributes(activeImage)} />
      <button ref={opener} type="button" className="gallery-fullscreen-button" onClick={() => setFullscreen(true)} aria-label={`Open ${activeImage.title} in fullscreen preview`}><Maximize2 size={16} /><span>View full size</span></button>
      <figcaption><strong>{activeImage.title}</strong>{activeImage.description && <span>{activeImage.description}</span>}</figcaption>
    </figure>
    {availableImages.length > 1 && <div className="project-gallery-controls"><button type="button" onClick={() => move(-1)} aria-label="Previous project image"><ArrowLeft size={17} /> Previous</button><span aria-live="polite">{currentIndex + 1} / {availableImages.length}</span><button type="button" onClick={() => move(1)} aria-label="Next project image">Next <ArrowRight size={17} /></button></div>}
    {availableImages.length > 1 && <div className="project-gallery-thumbnails" aria-label="Choose project image">{availableImages.map((image, index) => <button type="button" key={image.src} className={index === currentIndex ? 'is-selected' : ''} onClick={() => setSelectedIndex(index)} aria-label={`Show image ${index + 1}: ${image.title}`} aria-pressed={index === currentIndex}><img src={image.src} alt="" loading="lazy" decoding="async" {...imageAttributes(image)} /></button>)}</div>}
    {fullscreen && <div className="project-image-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget) setFullscreen(false); }}><section className="project-image-dialog" role="dialog" aria-modal="true" aria-label={`${projectTitle}: ${activeImage.title}`} tabIndex={-1}><button ref={closeButton} type="button" className="gallery-close-button" onClick={() => setFullscreen(false)} aria-label="Close fullscreen preview"><X size={20} /></button>{availableImages.length > 1 && <button type="button" className="gallery-dialog-previous" onClick={() => move(-1)} aria-label="Previous project image"><ArrowLeft size={20} /></button>}<figure><img src={activeImage.src} alt={activeImage.alt} decoding="async" {...imageAttributes(activeImage)} /><figcaption><strong>{activeImage.title}</strong>{activeImage.description && <span>{activeImage.description}</span>}</figcaption></figure>{availableImages.length > 1 && <button type="button" className="gallery-dialog-next" onClick={() => move(1)} aria-label="Next project image"><ArrowRight size={20} /></button>}</section></div>}
  </div>;
}
