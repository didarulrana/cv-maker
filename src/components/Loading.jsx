import { useT } from './i18n.jsx';

export default function Loading() {
  const tr = useT();
  return <p className="wrap loading" role="status"><span className="spinner" aria-hidden="true" />{tr('Loading...')}</p>;
}
