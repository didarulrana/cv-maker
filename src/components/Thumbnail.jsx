import Preview from './Preview.jsx';

// Non-interactive miniature of the first page of a CV.
export default function Thumbnail({ template, data }) {
  return (
    <div className="thumb" aria-hidden="true" inert>
      <Preview template={template} data={data} />
    </div>
  );
}
