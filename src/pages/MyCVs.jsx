import { useEffect, useState } from 'react';
import { listCVs } from '../services/storage.js';

export default function MyCVs() {
  const [cvs, setCVs] = useState([]);

  useEffect(() => {
    listCVs().then(setCVs);
  }, []);

  return (
    <>
      <h1>My CVs</h1>
      {cvs.length === 0 ? (
        <p>No saved CVs yet.</p>
      ) : (
        <ul>
          {cvs.map((cv) => (
            <li key={cv.id}>{cv.data.basics.name || 'Untitled'} ({cv.templateId})</li>
          ))}
        </ul>
      )}
    </>
  );
}
