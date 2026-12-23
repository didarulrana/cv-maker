import { Link } from 'react-router-dom';
import { PORTFOLIO_URL } from '../core/config.js';

export default function About() {
  return (
    <div className="wrap prose">
      <h1>About</h1>
      <p>CV Maker is a free tool for making a clean CV: pick a template, fill in the form, check the live preview and save it as a PDF.</p>
      <p>You do not need an account. Your CVs stay in your own browser.</p>
      <p>
        Made by <a href={PORTFOLIO_URL} target="_blank" rel="noopener noreferrer">Didarul Islam Rana</a>, an IT professional in Dhaka, Bangladesh.
      </p>
      <p><Link className="btn btn-primary" to="/">Make your CV</Link></p>
    </div>
  );
}
