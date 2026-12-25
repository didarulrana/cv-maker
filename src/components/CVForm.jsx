import { useRef } from 'react';
import CountryStamps from './CountryStamps.jsx';
import Field, { LinesField } from './Field.jsx';
import PersonalFields from './PersonalFields.jsx';
import PhotoField from './PhotoField.jsx';
import RepeatList from './RepeatList.jsx';
import SectionManager from './SectionManager.jsx';
import { getCountry } from '../core/countries.js';
import { hasField } from '../core/fields.js';
import { useT } from './i18n.jsx';

const basicsFields = [
  ['name', 'Full name'],
  ['title', 'Job title'],
  ['email', 'Email', 'email'],
  ['phone', 'Phone', 'tel'],
  ['address', 'Address'],
  ['linkedin', 'LinkedIn', 'url'],
  ['github', 'GitHub', 'url'],
  ['portfolio', 'Portfolio website', 'url'],
];

// Sections that are a plain list, one item per line.
const lineSections = [
  ['skills', 'Skills'],
  ['software', 'Software'],
  ['hobbies', 'Hobbies'],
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
  ['internships', 'Internships', [
    { key: 'role', label: 'Role' },
    { key: 'org', label: 'Company' },
    { key: 'start', label: 'Start date', date: true },
    { key: 'end', label: 'End date', date: true, present: true },
    { key: 'bullets', label: 'Responsibilities', lines: true },
  ]],
  ['volunteer', 'Volunteer Experience', [
    { key: 'role', label: 'Role' },
    { key: 'org', label: 'Organization' },
    { key: 'start', label: 'Start date', date: true },
    { key: 'end', label: 'End date', date: true, present: true },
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
  ['trainings', 'Training', [
    { key: 'name', label: 'Name' },
    { key: 'org', label: 'Organization' },
    { key: 'year', label: 'Year' },
  ]],
  ['workshops', 'Workshops', [
    { key: 'name', label: 'Name' },
    { key: 'org', label: 'Organization' },
    { key: 'year', label: 'Year' },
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
  ['awards', 'Awards', [
    { key: 'name', label: 'Award' },
    { key: 'year', label: 'Year' },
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

// Form steps. A step is skipped when the template or country leaves all of it out.
const steps = [
  { title: 'Your details', basics: ['name', 'title', 'email', 'phone', 'address', 'linkedin', 'github', 'portfolio', 'links', 'photo'],
    hint: 'Add your name, phone and email. An email address made from your name looks best.' },
  { title: 'Summary', basics: ['summary'],
    hint: 'In 2–3 lines, say what you can do, your years of experience and the job you want.' },
  { title: 'Experience', sections: ['experience', 'internships', 'volunteer'],
    hint: 'Put your latest job first. Write one task per line, with numbers if you can.' },
  { title: 'Education', sections: ['education', 'certifications', 'trainings', 'workshops', 'awards'],
    hint: 'Put your latest degree first. If you are still studying, write the expected year.' },
  { title: 'Skills', sections: ['skills', 'software', 'languages', 'projects', 'hobbies'],
    hint: 'List skills that match the job you are applying for, one per line.' },
  { title: 'Final details', sections: ['references', 'personal'], basics: ['declaration'],
    hint: 'Ask before you list someone as a reference. Empty fields do not show on the CV.' },
  { title: 'Sections', arrange: true,
    hint: 'Drag to change the order, untick to hide, or add your own section. Hidden sections are not deleted.' },
];

export default function CVForm({ data, template, step, onStep, onChange }) {
  const tr = useT();
  const { fields: allowed } = template;
  const country = getCountry(data.basics.country);
  const has = (section, key) => !country.hide.includes(key) && hasField(allowed, section, key);
  const hasSection = (section) => !country.hide.includes(section) && (!allowed || Boolean(allowed[section]));
  const setBasics = (key, value) => onChange({ ...data, basics: { ...data.basics, [key]: value } });
  const set = (key, value) => onChange({ ...data, [key]: value });

  const visible = steps.filter(
    (s) => s.arrange || s.basics?.some((key) => has('basics', key)) || s.sections?.some(hasSection),
  );
  const index = Math.min(step, visible.length - 1);
  const current = visible[index];
  const inStep = (key) => current.basics?.includes(key) && has('basics', key);
  const show = (section) => current.sections?.includes(section) && hasSection(section);

  const form = useRef(null);
  const go = (next) => {
    onStep(next);
    if (form.current.getBoundingClientRect().top < 130) form.current.scrollIntoView();
  };

  const repeat = sections.filter(([key]) => show(key));

  return (
    <form ref={form} onSubmit={(e) => e.preventDefault()}>
      <CountryStamps value={country.code} onChange={(code) => setBasics('country', code)} />
      <div className="progress">
        <div className="progress-head">
          <strong>{tr(current.title)}</strong>
          <span>{tr('Step {n} of {total}', { n: index + 1, total: visible.length })}</span>
        </div>
        <div className="progress-bar">
          {visible.map((s, i) => (
            <button key={s.title} type="button" className={i <= index ? 'done' : ''} title={tr(s.title)} aria-label={tr(s.title)} aria-current={i === index ? 'step' : undefined} onClick={() => go(i)} />
          ))}
        </div>
        <p className="hint">{tr(current.hint)}</p>
      </div>

      {current.basics && current.basics.some((key) => has('basics', key)) && (
        <fieldset>
          <legend>{tr(inStep('declaration') ? 'Declaration' : 'Basics')}</legend>
          {basicsFields.filter(([key]) => inStep(key)).map(([key, label, type]) => (
            <Field key={key} label={label} type={type} value={data.basics[key]} onChange={(v) => setBasics(key, v)} />
          ))}
          {inStep('links') && (
            <LinesField label="Other links" value={data.basics.links} onChange={(v) => setBasics('links', v)} />
          )}
          {inStep('photo') && <PhotoField value={data.basics.photo} onChange={(v) => setBasics('photo', v)} />}
          {inStep('summary') && (
            <Field label="Summary" multiline value={data.basics.summary} onChange={(v) => setBasics('summary', v)} />
          )}
          {inStep('declaration') && (
            <Field label="Declaration text" multiline value={data.basics.declaration} onChange={(v) => setBasics('declaration', v)} />
          )}
        </fieldset>
      )}
      {lineSections.filter(([key]) => show(key)).map(([key, title]) => (
        <fieldset key={key}>
          <legend>{tr(title)}</legend>
          <LinesField label={title} value={data[key]} onChange={(v) => set(key, v)} />
          {key === 'software' && <p className="hint">{tr('Add a level to draw a bar, e.g. Photoshop 80%')}</p>}
        </fieldset>
      ))}
      {repeat.map(([key, title, list]) => (
        <RepeatList
          key={key}
          title={title}
          fields={list.filter((f) => has(key, f.key))}
          items={data[key]}
          onChange={(v) => set(key, v)}
        />
      ))}
      {show('personal') && <PersonalFields items={data.personal} extra={country.personal} onChange={(v) => set('personal', v)} />}
      {current.arrange && (
        <SectionManager
          data={data}
          template={template}
          // Only what this design and country can show.
          allowed={(id) => (id === 'summary' || id === 'declaration' ? has('basics', id) : id.startsWith('custom-') || hasSection(id))}
          onChange={onChange}
        />
      )}

      <div className="step-nav">
        <button type="button" className="btn" disabled={index === 0} onClick={() => go(index - 1)}>{tr('Back')}</button>
        {index < visible.length - 1 ? (
          <button type="button" className="btn btn-primary" onClick={() => go(index + 1)}>{tr('Next')}</button>
        ) : (
          <span>{tr('All done. Now press Save PDF.')}</span>
        )}
      </div>
    </form>
  );
}
