import type { ReactNode } from "react";
import { sitePath, type SitePage } from "../sitePath";

const navigation: { page: SitePage; label: string; path: string }[] = [
  { page: "home", label: "Hjem", path: "" },
  { page: "media", label: "Media", path: "media/" },
  { page: "about", label: "Om oss", path: "om-oss/" },
];

export function SiteLayout({
  children,
  currentPage,
}: {
  children: ReactNode;
  currentPage: SitePage;
}) {
  return (
    <>
      <header className="site-header">
        <div className="header-inner">
          <a
            className="brand-link"
            href={sitePath("", currentPage)}
            aria-label="D'Stemmer – hjem"
          >
            <img
              className="brand-logo"
              src={sitePath("./images/logo/Dstemmer_logo_middels.png", currentPage)}
              alt="D'Stemmer"
            />
          </a>
          <nav className="site-nav" aria-label="Hovedmeny">
            {navigation.map(({ page, label, path }) => (
              <a
                key={page}
                href={sitePath(path, currentPage)}
                aria-current={currentPage === page ? "page" : undefined}
              >
                {label}
              </a>
            ))}
            <a
              href="https://www.facebook.com/share/1JjHY4qevQ/"
              target="_blank"
              rel="noopener noreferrer"
            >
              Facebook
            </a>
          </nav>
        </div>
      </header>
      <main className="main-content">{children}</main>
      <footer className="site-footer">
        <div className="footer-inner">
          <p>D'Stemmer · vokalgruppe fra Hvaler</p>
          <p>
            <a href="mailto:dstemmer@gmail.com">dstemmer@gmail.com</a>
            {" · "}
            <a href="tel:+4792886814">+47 928 86 814</a>
          </p>
        </div>
      </footer>
    </>
  );
}
