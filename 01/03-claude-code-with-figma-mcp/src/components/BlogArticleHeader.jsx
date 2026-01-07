import './BlogArticleHeader.css';

export default function BlogArticleHeader({ date, headline }) {
  return (
    <div className="blog-article-header">
      <p className="blog-article-header-date">{date}</p>
      <h1 className="blog-article-header-headline">{headline}</h1>
    </div>
  );
}
