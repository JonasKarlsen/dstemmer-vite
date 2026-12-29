import { useEffect, useRef, useState } from "react";
import { SiteLayout } from "../components/SiteLayout";
import { sitePath } from "../sitePath";

const videos = [
    {
    title: "D'Stemmer & Harmony Harbour",
    image: "./images/youtube_thumb4.jpg",
    href: "https://youtu.be/wASnjQwglbU",
  },
  {
    title: "D'Stemmer i Fredrikstad Kirke 28. oktober",
    image: "./images/youtube_thumb.png",
    href: "https://youtu.be/-mHUq7yZgPk",
  },
  {
    title: "Øving med D'Stemmer – You've Got a Friend",
    image: "./images/youtube_thumb2.jpg",
    href: "https://youtu.be/tL5rjNd9f4g",
  },
  {
    title: "Øving med D'Stemmer – Songbird",
    image: "./images/youtube_thumb3.jpg",
    href: "https://youtu.be/V9IoSOboaIc",
  },
];

const photos = [
  { src: "./images/gruppebilde_piano2.JPG", alt: "D'Stemmer foran pianoet" },
  { src: "./images/gruppebilde_ute.JPG", alt: "D'Stemmer samlet utendørs" },
  { src: "./images/gruppebilde_ute2.JPG", alt: "D'Stemmer på Hvaler" },
  { src: "./images/gruppebilde_ute3.JPG", alt: "D'Stemmer samlet ute" },
  { src: "./images/gruppebilde_ute4.JPG", alt: "D'Stemmer smiler til kameraet" },
];

export function MediaPage() {
  const [activePhotoIndex, setActivePhotoIndex] = useState<number | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const activePhoto =
    activePhotoIndex === null ? null : photos[activePhotoIndex];

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) {
      return;
    }

    if (activePhotoIndex === null) {
      if (dialog.open) {
        dialog.close();
      }
    } else if (!dialog.open) {
      dialog.showModal();
    }
  }, [activePhotoIndex]);

  const showPreviousPhoto = () =>
    setActivePhotoIndex((index) =>
      index === null ? null : (index + photos.length - 1) % photos.length,
    );
  const showNextPhoto = () =>
    setActivePhotoIndex((index) =>
      index === null ? null : (index + 1) % photos.length,
    );

  return (
    <SiteLayout currentPage="media">
      <header className="page-intro">
        <p className="eyebrow">Et glimt av D'Stemmer</p>
        <h1>Bilder og videoer</h1>
        <p>Se noen av opptredenene våre og bli med bak kulissene på øving.</p>
      </header>

      <section aria-labelledby="videos-title">
        <div className="section-heading">
          <h2 id="videos-title">Videoer</h2>
        </div>
        <div className="video-grid">
          {videos.map((video) => (
            <a
              className="video-card"
              key={video.href}
              href={video.href}
              target="_blank"
              rel="noreferrer"
            >
              <div className="video-image">
                <img src={sitePath(video.image, "media")} alt="" loading="lazy" />
              </div>
              <div className="video-copy">
                <h3>{video.title}</h3>
                <span>Se video på YouTube ↗</span>
              </div>
            </a>
          ))}
        </div>
      </section>

      <section className="section" aria-labelledby="photos-title">
        <div className="section-heading">
          <h2 id="photos-title">Bilder</h2>
        </div>
        <div className="gallery-grid">
          {photos.map((photo, index) => (
            <button
              className="gallery-image"
              key={photo.src}
              type="button"
              aria-label={`Forstørr bilde ${index + 1}: ${photo.alt}`}
              onClick={() => setActivePhotoIndex(index)}
            >
              <img src={sitePath(photo.src, "media")} alt="" loading="lazy" />
            </button>
          ))}
        </div>
      </section>
      <dialog
        aria-label="Bildegalleri"
        className="gallery-dialog"
        ref={dialogRef}
        onCancel={(event) => {
          event.preventDefault();
          setActivePhotoIndex(null);
        }}
        onClose={() => setActivePhotoIndex(null)}
        onClick={(event) => {
          if (event.target === event.currentTarget) {
            setActivePhotoIndex(null);
          }
        }}
        onKeyDown={(event) => {
          if (event.key === "ArrowLeft") {
            showPreviousPhoto();
          } else if (event.key === "ArrowRight") {
            showNextPhoto();
          }
        }}
      >
        {activePhoto && activePhotoIndex !== null && (
          <>
            <div className="gallery-dialog-header">
              <p className="gallery-dialog-count">
                Bilde {activePhotoIndex + 1} av {photos.length}
              </p>
              <button
                aria-label="Lukk bildegalleri"
                className="gallery-dialog-close"
                type="button"
                autoFocus
                onClick={() => setActivePhotoIndex(null)}
              >
                ×
              </button>
            </div>
            <div className="gallery-dialog-content">
              <button
                aria-label="Forrige bilde"
                className="gallery-dialog-nav"
                type="button"
                onClick={showPreviousPhoto}
              >
                ‹
              </button>
              <figure className="gallery-dialog-photo">
                <img
                  src={sitePath(activePhoto.src, "media")}
                  alt={activePhoto.alt}
                />
                <figcaption>{activePhoto.alt}</figcaption>
              </figure>
              <button
                aria-label="Neste bilde"
                className="gallery-dialog-nav"
                type="button"
                onClick={showNextPhoto}
              >
                ›
              </button>
            </div>
          </>
        )}
      </dialog>
    </SiteLayout>
  );
}
