import { NavLink, Route, Routes, useParams } from 'react-router-dom';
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
        <strong>CV Maker</strong>
        <nav>
          <NavLink to="/" end>Templates</NavLink>
          <NavLink to="/my-cvs">My CVs</NavLink>
        </nav>
      </header>
      <main className="page">
        <Routes>
          <Route path="/" element={<Gallery />} />
          <Route path="/editor/:templateId/:cvId?" element={<EditorRoute />} />
          <Route path="/my-cvs" element={<MyCVs />} />
          <Route path="*" element={<Gallery />} />
        </Routes>
      </main>
    </>
  );
}
