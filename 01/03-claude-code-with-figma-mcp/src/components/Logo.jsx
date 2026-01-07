import { Link } from 'react-router-dom';
import IconArrowLeft from './IconArrowLeft';
import './Logo.css';

export default function Logo({ variant = 'default' }) {
  if (variant === 'with-back') {
    return (
      <div className="logo logo-with-back">
        <Link to="/" className="back-button">
          <IconArrowLeft />
        </Link>
        <h1 className="logo-text logo-text-small">My blog</h1>
      </div>
    );
  }

  return (
    <div className="logo">
      <h1 className="logo-text">My blog</h1>
    </div>
  );
}
