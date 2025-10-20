import { createContext, useState, type ReactNode } from "react";

export interface Article {
  id: number;
  title: string;
  content: string;
  tags: string[];
  category: string;
  author: string;
  seoTitle: string;
  metaDescription: string;
  focusKeyword: string;
  date: string;
}

interface ArticleContextType {
  articles: Article[];
  addArticle: (article: Article) => void;
  updateArticle: (updated: Article) => void;
}

export const ArticleContext = createContext<ArticleContextType>({
  articles: [],
  addArticle: () => {},
  updateArticle: () => {},
});

export function ArticleProvider({ children }: { children: ReactNode }) {
  const [articles, setArticles] = useState<Article[]>([]);

  const addArticle = (article: Article) => {
    setArticles((prev) => [article, ...prev]);
  };

  const updateArticle = (updated: Article) => {
    setArticles((prev) =>
      prev.map((art) => (art.id === updated.id ? updated : art))
    );
  };

  return (
    <ArticleContext.Provider value={{ articles, addArticle, updateArticle }}>
      {children}
    </ArticleContext.Provider>
  );
}
