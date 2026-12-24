import { Link } from 'react-router-dom';
import Logo from './Logo.jsx';

// The logo: opens the home page, or slides back to its top when already there.
export default function HomeLink({ dark, onClick }) {
  const click = () => {
    onClick?.();
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: still ? 'auto' : 'smooth' });
  };
  return (
    <Link to="/" className="brand" onClick={click}>
      <Logo dark={dark} />
    </Link>
  );
}
