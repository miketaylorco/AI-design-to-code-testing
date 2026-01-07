import BlogHeader from '../components/BlogHeader';
import BlogTeaserItem from '../components/BlogTeaserItem';
import { blogPosts } from '../data/blogData';
import './BlogIndex.css';

export default function BlogIndex() {
  return (
    <div className="blog-index">
      <BlogHeader variant="default" />
      <div className="blog-item-list">
        {blogPosts.map(post => (
          <BlogTeaserItem
            key={post.id}
            id={post.id}
            date={post.date}
            headline={post.headline}
            description={post.description}
          />
        ))}
      </div>
    </div>
  );
}
