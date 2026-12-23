import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="footer">
      <div>
        <span>
          © CV Maker · Made by{' '}
          <a href="https://didarulrana.github.io/" target="_blank" rel="noopener noreferrer">Didarul Islam Rana</a>
        </span>
        <nav>
          <Link to="/about">About</Link>
          <Link to="/contact">Contact</Link>
          <Link to="/privacy">Privacy Policy</Link>
        </nav>
      </div>
    </footer>
  );
}
