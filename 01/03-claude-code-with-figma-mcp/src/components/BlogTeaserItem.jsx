import { Link } from 'react-router-dom';
import './BlogTeaserItem.css';

export default function BlogTeaserItem({ id, date, headline, description }) {
  return (
    <Link to={`/article/${id}`} className="blog-teaser-item">
      <p className="blog-teaser-date">{date}</p>
      <h2 className="blog-teaser-headline">{headline}</h2>
      <div className="blog-teaser-description">
        <p>{description}</p>
      </div>
    </Link>
  );
}
