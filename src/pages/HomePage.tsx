import { useEffect, useState } from "react";
import { newsArticles, isArticleVisible } from "../content/news";
import { SiteLayout } from "../components/SiteLayout";
import { sitePath } from "../sitePath";

const maxTimeout = 2_147_483_647;

function useCurrentTimestamp() {
  const [now, setNow] = useState(() => Date.now());

  useEffect(() => {
    const nextExpiration = newsArticles.reduce<number | undefined>(
      (next, article) => {
        if (!article.expirationDate) {
          return next;
        }

        const expiration = Date.parse(article.expirationDate);
        return expiration > now && (next === undefined || expiration < next)
          ? expiration
          : next;
      },
      undefined,
    );

    if (nextExpiration === undefined) {
      return;
    }

    const delay = Math.min(Math.max(nextExpiration - Date.now(), 0), maxTimeout);
    const timeout = window.setTimeout(() => setNow(Date.now()), delay);
    return () => window.clearTimeout(timeout);
  }, [now]);

  return now;
}

export function HomePage() {
  const now = useCurrentTimestamp();
  const visibleArticles = newsArticles.filter((article) =>
    isArticleVisible(article, now),
  );

  return (
    <SiteLayout currentPage="home">
      <section className="hero" aria-labelledby="intro-title">
        <div className="hero-copy">
          <p className="eyebrow">Vokalgruppe fra Hvaler</p>
          <h1 id="intro-title">D'Stemmer, <br />en liten vokalgruppe fra Hvaler</h1>
          <p>
            Vi tar gjerne oppdrag for å synge i bryllup, begravelser,
            konfirmasjoner, bursdager, julebord, firmafester eller andre
            anledninger. Vi synger både i kirker og på andre steder, har et
            variert repertoar og tar gjerne imot ønsker om sanger.
          </p>
          <a className="button-link" href="#nyheter">
            Les siste nytt <span aria-hidden="true">↓</span>
          </a>
        </div>
        <div className="hero-image">
          <img
            src={sitePath("./images/gruppebilde_piano1.JPG", "home")}
            alt="D'Stemmer samlet foran pianoet"
            fetchPriority="high"
          />
        </div>
      </section>

      <section className="section" id="nyheter" aria-labelledby="news-title">
        <div className="section-heading">
          <p className="eyebrow">Fra D'Stemmer</p>
          <h2 id="news-title">Nyheter</h2>
        </div>
        {visibleArticles.length > 0 ? (
          <div className="news-list">
            {visibleArticles.map((article) => (
              <article className="news-card" key={`${article.title}-${article.publishedAt}`}>
                <div className="news-copy">
                  <h3>{article.title}</h3>
                  <p className="news-date">
                    Publisert{" "}
                    <time dateTime={article.publishedAt}>
                      {new Intl.DateTimeFormat("nb-NO", {
                        dateStyle: "long",
                      }).format(new Date(article.publishedAt))}
                    </time>
                  </p>
                  <p className="news-body">{article.body}</p>
                </div>
                {article.media && (
                  <div className="article-media">
                    <img
                      src={sitePath(article.media.src, "home")}
                      alt={article.media.alt}
                      loading="lazy"
                    />
                  </div>
                )}
              </article>
            ))}
          </div>
        ) : (
          <p className="empty-news">Det er ingen aktuelle nyheter akkurat nå.</p>
        )}
      </section>

      <section className="section contact-panel" aria-labelledby="contact-title">
        <div>
          <p className="eyebrow">Ta kontakt</p>
          <h2 id="contact-title">Vil du booke D'Stemmer?</h2>
          <p>Send oss en e-post eller ring for mer informasjon.</p>
        </div>
        <div className="contact-actions">
          <a className="button-link contact-link" href="mailto:dstemmer@gmail.com">
            <svg
              aria-hidden="true"
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <rect x="3" y="5" width="18" height="14" rx="2" />
              <path d="m3 7 9 6 9-6" />
            </svg>
            dstemmer@gmail.com
          </a>
          <a className="button-link contact-link" href="tel:+4792886814">
            <svg
              aria-hidden="true"
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.79 19.79 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.12.96.36 1.9.7 2.8a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.9.34 1.84.58 2.8.7A2 2 0 0 1 22 16.92z" />
            </svg>
            +47 928 86 814
          </a>
        </div>
      </section>
    </SiteLayout>
  );
}
