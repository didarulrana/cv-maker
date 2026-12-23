import { Route, Routes, useParams } from 'react-router-dom';
import Footer from './components/Footer.jsx';
import Header from './components/Header.jsx';
import ComingSoon from './pages/ComingSoon.jsx';
import Gallery from './pages/Gallery.jsx';
import useSmoothLocation from './components/useSmoothLocation.js';
import Editor from './pages/Editor.jsx';
import MyCVs from './pages/MyCVs.jsx';

// Remounts the editor when the template or CV changes.
function EditorRoute() {
  const { templateId, cvId = 'new' } = useParams();
  return <Editor key={`${templateId}/${cvId}`} />;
}

export default function App() {
  const location = useSmoothLocation();

  return (
    <>
      <Header />
      <main>
        {/* The key replays the fade-in on browsers without View Transitions. */}
        <div className="page-in" key={location.pathname.split('/')[1]}>
          <Routes location={location}>
            <Route path="/" element={<Gallery />} />
            <Route path="/editor/:templateId/:cvId?" element={<EditorRoute />} />
            <Route path="/my-cvs" element={<MyCVs />} />
            <Route path="/about" element={<ComingSoon title="About" />} />
            <Route path="/contact" element={<ComingSoon title="Contact" />} />
            <Route path="/privacy" element={<ComingSoon title="Privacy Policy" />} />
            <Route path="*" element={<Gallery />} />
          </Routes>
        </div>
      </main>
      <Footer />
    </>
  );
}
