import { useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight, X } from 'lucide-react';
import { PageHeading } from '../components/UI.jsx';
import { gallery } from '../data/site.js';

const categories = ['All', 'Destinations', 'Sightseeing', 'Stays', 'Group tours', 'Experiences'];

export default function Gallery() {
  const [category, setCategory] = useState('All');
  const [activeIndex, setActiveIndex] = useState(null);
  const dialogRef = useRef(null);
  const triggerRef = useRef(null);
  const photos = category === 'All' ? gallery : gallery.filter((photo) => photo.category === category);
  const activePhoto = activeIndex === null ? null : photos[activeIndex];
  const isOpen = activeIndex !== null;

  useEffect(() => {
    if (activeIndex !== null && dialogRef.current && !dialogRef.current.open) dialogRef.current.showModal();
  }, [activeIndex]);

  useEffect(() => {
    if (!isOpen) return undefined;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = previousOverflow; };
  }, [isOpen]);

  function openPhoto(index, event) {
    triggerRef.current = event.currentTarget;
    setActiveIndex(index);
  }

  function movePhoto(direction) {
    setActiveIndex((index) => (index + direction + photos.length) % photos.length);
  }

  function closePhoto() {
    dialogRef.current?.close();
  }

  function handleClose() {
    setActiveIndex(null);
    triggerRef.current?.focus();
  }

  function closeBackdrop(event) {
    if (event.target !== event.currentTarget) return;
    const bounds = event.currentTarget.getBoundingClientRect();
    if (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) closePhoto();
  }

  function handleKeys(event) {
    if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
      event.preventDefault();
      movePhoto(event.key === 'ArrowRight' ? 1 : -1);
    }
  }

  return (
    <>
      <PageHeading eyebrow="A LITTLE WINDOW TO THE WORLD" title={<>Places to pause.<br /><em>Moments to keep.</em></>} description="A collection of places, colours and little moments to inspire wherever you go next." />
      <section className="container section-space gallery-section" aria-label="Travel inspiration gallery">
        <div className="gallery-filters" aria-label="Filter gallery">
          {categories.map((item) => <button key={item} type="button" className={`filter-pill${category === item ? ' active' : ''}`} aria-pressed={category === item} onClick={() => setCategory(item)}>{item}</button>)}
        </div>
        <div className="gallery-grid">
          {photos.map((photo, index) => (
            <button type="button" className="gallery-item" key={photo.src} onClick={(event) => openPhoto(index, event)} aria-label={`View ${photo.title}`} aria-haspopup="dialog">
              <img src={photo.src} alt={photo.alt} loading="lazy" width="900" height="1100" />
              <span className="gallery-caption"><span><small>{photo.category}</small><strong>{photo.title}</strong></span><ArrowUpRight size={22} aria-hidden="true" /></span>
            </button>
          ))}
        </div>
        <p className="gallery-note">Travel inspiration / illustrative stock photography</p>
      </section>
      <dialog className="lightbox" ref={dialogRef} onClose={handleClose} onClick={closeBackdrop} onKeyDown={handleKeys} aria-labelledby="lightbox-title">
        {activePhoto && <>
          <button type="button" className="lightbox-close icon-button" onClick={closePhoto} aria-label="Close photo" autoFocus><X size={24} aria-hidden="true" /></button>
          <img className="lightbox-image" src={activePhoto.src} alt={activePhoto.alt} />
          <div className="lightbox-controls">
            <button type="button" className="icon-button" onClick={() => movePhoto(-1)} aria-label="Previous photo"><ArrowLeft size={22} aria-hidden="true" /></button>
            <div aria-live="polite"><h2 id="lightbox-title">{activePhoto.title}</h2><p>{activeIndex + 1} / {photos.length} · {activePhoto.category}</p></div>
            <button type="button" className="icon-button" onClick={() => movePhoto(1)} aria-label="Next photo"><ArrowRight size={22} aria-hidden="true" /></button>
          </div>
        </>}
      </dialog>
    </>
  );
}
