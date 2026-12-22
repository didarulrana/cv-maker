import { Link, NavLink, Route, Routes, useParams } from 'react-router-dom';
import Gallery from './pages/Gallery.jsx';
import Editor from './pages/Editor.jsx';
import MyCVs from './pages/MyCVs.jsx';

// Remounts the editor when the template or CV changes.
function EditorRoute() {
  const { templateId, cvId = 'new' } = useParams();
  return <Editor key={`${templateId}/${cvId}`} />;
}

export default function App() {
  return (
    <>
      <header className="topbar">
        <Link to="/" className="brand">CV Maker</Link>
        <nav>
          <NavLink to="/" end>Templates</NavLink>
          <NavLink to="/my-cvs">My CVs</NavLink>
        </nav>
      </header>
      <main>
        <Routes>
          <Route path="/" element={<Gallery />} />
          <Route path="/editor/:templateId/:cvId?" element={<EditorRoute />} />
          <Route path="/my-cvs" element={<MyCVs />} />
          <Route path="*" element={<Gallery />} />
        </Routes>
      </main>
      <footer className="footer">Your CVs are saved only in this browser. Export JSON to keep a backup.</footer>
    </>
  );
}
