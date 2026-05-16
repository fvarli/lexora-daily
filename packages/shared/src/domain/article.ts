export interface Article {
  id: string;
  slug: string;
  title: string;
  language: string;
  topicId: ArticleTopic['id'] | null;
  collectionId: ArticleCollection['id'] | null;
  createdAt: string;
  updatedAt: string;
}

export interface ArticleEdition {
  id: string;
  articleId: Article['id'];
  publishedFor: string;
  publishedAt: string;
}

export interface ArticleCollection {
  id: string;
  slug: string;
  title: string;
  description: string | null;
}

export interface ArticleTopic {
  id: string;
  slug: string;
  title: string;
}
