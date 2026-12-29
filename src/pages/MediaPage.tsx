import { SiteLayout } from "../components/SiteLayout";
import { sitePath } from "../sitePath";

const videos = [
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
          {photos.map((photo) => (
            <figure className="gallery-image" key={photo.src}>
              <img src={sitePath(photo.src, "media")} alt={photo.alt} loading="lazy" />
            </figure>
          ))}
        </div>
      </section>
    </SiteLayout>
  );
}
