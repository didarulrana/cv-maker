import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { tools } from '../core/tools.js';

// Where the menu is a bar (not the mobile list), it opens on hover.
const isDesktop = () => window.matchMedia('(min-width: 801px)').matches;

export default function Header() {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false); // mobile menu
  const [toolsOpen, setToolsOpen] = useState(false);

  const close = () => {
    setOpen(false);
    setToolsOpen(false);
  };
  useEffect(close, [pathname]);

  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && close();
    const onClick = (e) => !e.target.closest('.topbar') && close();
    document.addEventListener('keydown', onKey);
    document.addEventListener('click', onClick);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('click', onClick);
    };
  }, []);

  // HashRouter owns the URL hash, so the section is passed as navigation state.
  const toTemplates = () => {
    close();
    navigate('/', { state: { section: 'templates' } });
  };

  return (
    <header className="topbar">
      <Link to="/" className="brand" onClick={close}>CV Maker</Link>
      <button type="button" className="burger" aria-label="Menu" aria-expanded={open} aria-controls="main-menu" onClick={() => setOpen(!open)}>
        <span />
      </button>
      <nav id="main-menu" className={open ? 'open' : ''}>
        <div
          className="menu-group"
          onPointerEnter={(e) => e.pointerType === 'mouse' && isDesktop() && setToolsOpen(true)}
          onPointerLeave={(e) => e.pointerType === 'mouse' && isDesktop() && setToolsOpen(false)}
        >
          <button type="button" className="nav-item" aria-expanded={toolsOpen} onClick={(e) => setToolsOpen(isDesktop() && e.detail > 0 && e.nativeEvent.pointerType === 'mouse' ? true : !toolsOpen)}>
            Career Tools ▾
          </button>
          {toolsOpen && (
            <div className="submenu">
              {tools.map((t) =>
                t.ready ? (
                  <Link key={t.path} to={t.path} onClick={close}>{t.name}</Link>
                ) : (
                  <span key={t.path}>{t.name} <small>Coming soon</small></span>
                ),
              )}
            </div>
          )}
        </div>
        <button type="button" className="nav-item" onClick={toTemplates}>Templates</button>
        <NavLink className="nav-item" to="/services" onClick={close}>Services</NavLink>
        <NavLink className="nav-item" to="/about" onClick={close}>About</NavLink>
        <NavLink className="nav-item" to="/contact" onClick={close}>Contact</NavLink>
        <NavLink className="nav-item mobile-only" to="/my-cvs" onClick={close}>My CVs</NavLink>
      </nav>
      {/* Sign in will sit here later. */}
      <div className="account">
        <NavLink className="nav-item account-link" to="/my-cvs" onClick={close}>My CVs</NavLink>
      </div>
    </header>
  );
}
