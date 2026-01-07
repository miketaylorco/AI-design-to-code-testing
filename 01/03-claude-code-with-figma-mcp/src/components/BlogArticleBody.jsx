import './BlogArticleBody.css';

export default function BlogArticleBody({ leadParagraph, paragraphs }) {
  return (
    <div className="blog-article-body">
      <div className="blog-article-content">
        {leadParagraph && (
          <p className="blog-article-lead">{leadParagraph}</p>
        )}
        {paragraphs && paragraphs.map((paragraph, index) => (
          <p key={index} className="blog-article-paragraph">{paragraph}</p>
        ))}
      </div>
    </div>
  );
}
