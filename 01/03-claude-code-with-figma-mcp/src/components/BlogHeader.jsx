import Logo from './Logo';
import ModeSwitcher from './ModeSwitcher';
import './BlogHeader.css';

export default function BlogHeader({ variant = 'default' }) {
  return (
    <header className="blog-header">
      <Logo variant={variant === 'with-back' ? 'with-back' : 'default'} />
      <ModeSwitcher />
    </header>
  );
}
