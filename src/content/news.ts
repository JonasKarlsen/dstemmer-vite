export interface ArticleMedia {
  type: "image";
  src: string;
  alt: string;
}

export interface NewsArticle {
  title: string;
  body: string;
  media?: ArticleMedia;
  publishedAt: string;
  expirationDate?: string;
}

type DraftArticle = Omit<NewsArticle, "publishedAt"> & {
  publishedAt?: string;
};

export function createNewsArticle(article: DraftArticle): NewsArticle {
  return {
    ...article,
    publishedAt: article.publishedAt ?? __BUILD_DATE__,
  };
}

export function isArticleVisible(
  article: NewsArticle,
  now: number = Date.now(),
): boolean {
  return !article.expirationDate || Date.parse(article.expirationDate) > now;
}

export const newsArticles: NewsArticle[] = [
  createNewsArticle({
    title: "D'Stemmer tar gjerne sangoppdrag",
    body:
      "Vi synger gjerne i bryllup, begravelser, konfirmasjoner, bursdager, julebord og andre anledninger. Vi opptrer både i kirker og andre lokaler, og tar gjerne imot ønsker om sanger. Ta kontakt for mer informasjon.",
    media: {
      type: "image",
      src: "./images/gruppebilde_ute4.JPG",
      alt: "D'Stemmer samlet utendørs",
    },
  }),
];
