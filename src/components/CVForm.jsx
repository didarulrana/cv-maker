import { useRef } from 'react';
import CountryStamps from './CountryStamps.jsx';
import Field, { LinesField } from './Field.jsx';
import PersonalFields from './PersonalFields.jsx';
import PhotoField from './PhotoField.jsx';
import RepeatList from './RepeatList.jsx';
import { getCountry } from '../core/countries.js';
import { hasField } from '../core/fields.js';

const basicsFields = [
  ['name', 'Full name'],
  ['title', 'Job title'],
  ['email', 'Email', 'email'],
  ['phone', 'Phone', 'tel'],
  ['address', 'Address'],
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
  { title: 'Your details', basics: ['name', 'title', 'email', 'phone', 'address', 'links', 'photo'],
    hint: 'নাম, ফোন আর ইমেইল দিন। নিজের নাম দিয়ে খোলা ইমেইল ব্যবহার করলে ভালো দেখায়।' },
  { title: 'Summary', basics: ['summary'],
    hint: '২–৩ লাইনে লিখুন আপনি কী কাজ পারেন, কত বছরের অভিজ্ঞতা আছে, আর কোন পদ খুঁজছেন।' },
  { title: 'Experience', sections: ['experience'],
    hint: 'সাম্প্রতিক চাকরি আগে দিন। প্রতি লাইনে একটা করে দায়িত্ব লিখুন, সম্ভব হলে সংখ্যাসহ।' },
  { title: 'Education', sections: ['education', 'certifications', 'awards'],
    hint: 'সর্বশেষ ডিগ্রি আগে দিন। পড়া চলমান থাকলে সম্ভাব্য পাশের সাল লিখুন।' },
  { title: 'Skills', sections: ['skills', 'software', 'languages', 'projects', 'hobbies'],
    hint: 'যে পদে আবেদন করছেন তার সাথে মেলে এমন দক্ষতা প্রতি লাইনে একটা করে লিখুন।' },
  { title: 'Final details', sections: ['references', 'personal'], basics: ['declaration'],
    hint: 'Reference দেওয়ার আগে তার অনুমতি নিন। ফাঁকা ঘর CV-তে দেখাবে না।' },
];

export default function CVForm({ data, fields: allowed, step, onStep, onChange }) {
  const country = getCountry(data.basics.country);
  const has = (section, key) => !country.hide.includes(key) && hasField(allowed, section, key);
  const hasSection = (section) => !country.hide.includes(section) && (!allowed || Boolean(allowed[section]));
  const setBasics = (key, value) => onChange({ ...data, basics: { ...data.basics, [key]: value } });
  const set = (key, value) => onChange({ ...data, [key]: value });

  const visible = steps.filter(
    (s) => s.basics?.some((key) => has('basics', key)) || s.sections?.some(hasSection),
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
          <strong>{current.title}</strong>
          <span>Step {index + 1} of {visible.length}</span>
        </div>
        <div className="progress-bar">
          {visible.map((s, i) => (
            <button key={s.title} type="button" className={i <= index ? 'done' : ''} title={s.title} aria-label={s.title} aria-current={i === index ? 'step' : undefined} onClick={() => go(i)} />
          ))}
        </div>
        <p className="hint" lang="bn">{current.hint}</p>
      </div>

      {current.basics && current.basics.some((key) => has('basics', key)) && (
        <fieldset>
          <legend>{inStep('declaration') ? 'Declaration' : 'Basics'}</legend>
          {basicsFields.filter(([key]) => inStep(key)).map(([key, label, type]) => (
            <Field key={key} label={label} type={type} value={data.basics[key]} onChange={(v) => setBasics(key, v)} />
          ))}
          {inStep('links') && (
            <LinesField label="Links" value={data.basics.links} onChange={(v) => setBasics('links', v)} />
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
          <legend>{title}</legend>
          <LinesField label={title} value={data[key]} onChange={(v) => set(key, v)} />
          {key === 'software' && <p className="hint">Add a level to draw a bar, e.g. Photoshop 80%</p>}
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
      {show('personal') && <PersonalFields items={data.personal} onChange={(v) => set('personal', v)} />}

      <div className="step-nav">
        <button type="button" className="btn" disabled={index === 0} onClick={() => go(index - 1)}>Back</button>
        {index < visible.length - 1 ? (
          <button type="button" className="btn btn-primary" onClick={() => go(index + 1)}>Next</button>
        ) : (
          <span lang="bn">শেষ! এবার Save PDF চাপুন।</span>
        )}
      </div>
    </form>
  );
}
