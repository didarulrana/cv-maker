import { Link } from 'react-router-dom';

export default function ComingSoon({ title }) {
  return (
    <div className="wrap">
      <h1>{title}</h1>
      <p>This page is coming soon.</p>
      <Link className="btn btn-primary" to="/">Back to home</Link>
    </div>
  );
}
