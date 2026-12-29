import { describe, expect, it } from "vitest";
import { createNewsArticle, isArticleVisible } from "./news";

describe("news articles", () => {
  it("defaults the publication timestamp to the build time", () => {
    const article = createNewsArticle({ title: "Test", body: "Body" });

    expect(article.publishedAt).toBe(__BUILD_DATE__);
  });

  it("hides an article at its expiration timestamp", () => {
    const expirationDate = "2026-12-29T12:00:00.000Z";
    const article = createNewsArticle({
      title: "Test",
      body: "Body",
      expirationDate,
    });

    expect(isArticleVisible(article, Date.parse(expirationDate) - 1)).toBe(true);
    expect(isArticleVisible(article, Date.parse(expirationDate))).toBe(false);
  });

  it("keeps an article without an expiration date visible", () => {
    const article = createNewsArticle({ title: "Test", body: "Body" });

    expect(isArticleVisible(article)).toBe(true);
  });
});
