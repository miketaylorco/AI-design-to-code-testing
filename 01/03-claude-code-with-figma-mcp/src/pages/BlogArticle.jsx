import { useParams } from 'react-router-dom';
import BlogHeader from '../components/BlogHeader';
import BlogArticleHeader from '../components/BlogArticleHeader';
import BlogArticleBody from '../components/BlogArticleBody';
import { blogPosts } from '../data/blogData';
import './BlogArticle.css';

export default function BlogArticle() {
  const { id } = useParams();
  const post = blogPosts.find(p => p.id === parseInt(id));

  if (!post) {
    return (
      <div className="blog-article">
        <BlogHeader variant="with-back" />
        <div className="article-not-found">
          <h1>Article not found</h1>
        </div>
      </div>
    );
  }

  return (
    <div className="blog-article">
      <BlogHeader variant="with-back" />
      <div className="article-content">
        <BlogArticleHeader date={post.date} headline={post.headline} />
        <BlogArticleBody leadParagraph={post.leadParagraph} paragraphs={post.paragraphs} />
      </div>
    </div>
  );
}
