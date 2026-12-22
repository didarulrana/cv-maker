import Field, { LinesField } from './Field.jsx';
import PersonalFields from './PersonalFields.jsx';
import PhotoField from './PhotoField.jsx';
import RepeatList from './RepeatList.jsx';
import { hasField } from '../core/fields.js';

const basicsFields = [
  ['name', 'Full name'],
  ['title', 'Job title'],
  ['email', 'Email', 'email'],
  ['phone', 'Phone', 'tel'],
  ['address', 'Address'],
];

const sections = [
  ['experience', 'Experience', [
    { key: 'role', label: 'Role' },
    { key: 'company', label: 'Company' },
    { key: 'location', label: 'Location' },
    { key: 'start', label: 'Start date', date: true },
    { key: 'end', label: 'End date', date: true, present: true },
    { key: 'desc', label: 'About the company' },
    { key: 'bullets', label: 'Responsibilities', lines: true },
  ]],
  ['education', 'Education', [
    { key: 'degree', label: 'Degree' },
    { key: 'school', label: 'School' },
    { key: 'location', label: 'Location' },
    { key: 'start', label: 'Start' },
    { key: 'end', label: 'End' },
    { key: 'result', label: 'Result' },
  ]],
  ['languages', 'Languages', [
    { key: 'name', label: 'Language' },
    { key: 'level', label: 'Level' },
  ]],
  ['projects', 'Projects', [
    { key: 'name', label: 'Name' },
    { key: 'desc', label: 'Description' },
    { key: 'link', label: 'Link' },
  ]],
  ['certifications', 'Certifications', [
    { key: 'name', label: 'Name' },
    { key: 'issuer', label: 'Issuer' },
    { key: 'year', label: 'Year' },
  ]],
  ['references', 'References', [
    { key: 'name', label: 'Name' },
    { key: 'role', label: 'Role' },
    { key: 'email', label: 'Email', type: 'email' },
    { key: 'phone', label: 'Mobile number', type: 'tel' },
  ]],
];

export default function CVForm({ data, fields: allowed, onChange }) {
  const has = (section, key) => hasField(allowed, section, key);
  const hasSection = (section) => !allowed || Boolean(allowed[section]);
  const setBasics = (key, value) => onChange({ ...data, basics: { ...data.basics, [key]: value } });
  const set = (key, value) => onChange({ ...data, [key]: value });

  return (
    <form onSubmit={(e) => e.preventDefault()}>
      <fieldset>
        <legend>Basics</legend>
        {basicsFields.filter(([key]) => has('basics', key)).map(([key, label, type]) => (
          <Field key={key} label={label} type={type} value={data.basics[key]} onChange={(v) => setBasics(key, v)} />
        ))}
        {has('basics', 'links') && (
          <LinesField label="Links" value={data.basics.links} onChange={(v) => setBasics('links', v)} />
        )}
        {has('basics', 'photo') && <PhotoField value={data.basics.photo} onChange={(v) => setBasics('photo', v)} />}
        {has('basics', 'summary') && (
          <Field label="Summary" multiline value={data.basics.summary} onChange={(v) => setBasics('summary', v)} />
        )}
      </fieldset>
      {hasSection('skills') && (
        <fieldset>
          <legend>Skills</legend>
          <LinesField label="Skills" value={data.skills} onChange={(v) => set('skills', v)} />
        </fieldset>
      )}
      {sections.filter(([key]) => hasSection(key)).map(([key, title, list]) => (
        <RepeatList
          key={key}
          title={title}
          fields={list.filter((f) => has(key, f.key))}
          items={data[key]}
          onChange={(v) => set(key, v)}
        />
      ))}
      {hasSection('personal') && <PersonalFields items={data.personal} onChange={(v) => set('personal', v)} />}
      {has('basics', 'declaration') && (
        <fieldset>
          <legend>Declaration</legend>
          <Field label="Declaration text" multiline value={data.basics.declaration} onChange={(v) => setBasics('declaration', v)} />
        </fieldset>
      )}
    </form>
  );
}
