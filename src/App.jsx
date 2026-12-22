import { NavLink, Route, Routes } from 'react-router-dom';
import Gallery from './pages/Gallery.jsx';
import Editor from './pages/Editor.jsx';
import MyCVs from './pages/MyCVs.jsx';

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
          <Route path="/editor/:templateId" element={<Editor />} />
          <Route path="/my-cvs" element={<MyCVs />} />
          <Route path="*" element={<Gallery />} />
        </Routes>
      </main>
    </>
  );
}
