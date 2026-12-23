import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { tools } from '../core/tools.js';
import { LanguageSwitch, useT } from './i18n.jsx';

// Where the menu is a bar (not the mobile list), it opens on hover.
const isDesktop = () => window.matchMedia('(min-width: 801px)').matches;

export default function Header() {
  const tr = useT();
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
      <button type="button" className="burger" aria-label={tr('Menu')} aria-expanded={open} aria-controls="main-menu" onClick={() => setOpen(!open)}>
        <span />
      </button>
      <nav id="main-menu" className={open ? 'open' : ''}>
        <div
          className="menu-group"
          onPointerEnter={(e) => e.pointerType === 'mouse' && isDesktop() && setToolsOpen(true)}
          onPointerLeave={(e) => e.pointerType === 'mouse' && isDesktop() && setToolsOpen(false)}
        >
          <button type="button" className="nav-item" aria-expanded={toolsOpen} onClick={(e) => setToolsOpen(isDesktop() && e.detail > 0 && e.nativeEvent.pointerType === 'mouse' ? true : !toolsOpen)}>
            {tr('Career Tools')} ▾
          </button>
          {toolsOpen && (
            <div className="submenu">
              {tools.map((t) =>
                t.ready ? (
                  <Link key={t.path} to={t.path} onClick={close}>{tr(t.name)}</Link>
                ) : (
                  <span key={t.path}>{tr(t.name)} <small>{tr('Coming soon')}</small></span>
                ),
              )}
            </div>
          )}
        </div>
        <button type="button" className="nav-item" onClick={toTemplates}>{tr('Templates')}</button>
        <NavLink className="nav-item" to="/services" onClick={close}>{tr('Services')}</NavLink>
        <NavLink className="nav-item" to="/about" onClick={close}>{tr('About')}</NavLink>
        <NavLink className="nav-item" to="/contact" onClick={close}>{tr('Contact')}</NavLink>
        <NavLink className="nav-item mobile-only" to="/my-cvs" onClick={close}>{tr('My CVs')}</NavLink>
      </nav>
      {/* Sign in will sit here later. */}
      <div className="account">
        <LanguageSwitch />
        <NavLink className="nav-item account-link" to="/my-cvs" onClick={close}>{tr('My CVs')}</NavLink>
      </div>
    </header>
  );
}
