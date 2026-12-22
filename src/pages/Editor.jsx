import { useState } from 'react';
import { useParams } from 'react-router-dom';
import Preview from '../components/Preview.jsx';
import { createSampleData } from '../core/sample.js';
import { getTemplate } from '../templates/registry.js';

export default function Editor() {
  const { templateId } = useParams();
  const template = getTemplate(templateId);
  const [data] = useState(createSampleData);

  if (!template) return <p>Template not found.</p>;

  return <Preview template={template} data={data} />;
}
