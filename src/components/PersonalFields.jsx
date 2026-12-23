import DateField from './DateField.jsx';
import Field from './Field.jsx';
import { PERSONAL_FIELDS } from '../core/personal.js';
import { useT } from './i18n.jsx';

export default function PersonalFields({ items, onChange }) {
  const tr = useT();
  const custom = items.filter((item) => !PERSONAL_FIELDS.includes(item.label));
  const valueOf = (label) => items.find((item) => item.label === label)?.value || '';

  // Common fields keep their usual order; the user's own fields follow.
  const commit = (values, others) =>
    onChange([
      ...PERSONAL_FIELDS.filter((label) => values[label]).map((label) => ({ label, value: values[label] })),
      ...others,
    ]);
  const values = Object.fromEntries(PERSONAL_FIELDS.map((label) => [label, valueOf(label)]));
  const setValue = (label, value) => commit({ ...values, [label]: value }, custom);
  const setCustom = (index, key, value) =>
    commit(values, custom.map((item, i) => (i === index ? { ...item, [key]: value } : item)));

  return (
    <fieldset>
      <legend>{tr('Personal information')}</legend>
      {PERSONAL_FIELDS.map((label) => {
        const Input = label === 'Date of Birth' ? DateField : Field;
        return <Input key={label} label={label} value={values[label]} onChange={(v) => setValue(label, v)} />;
      })}
      {custom.map((item, index) => (
        <div className="entry" key={index}>
          <Field label="Field name" value={item.label} onChange={(v) => setCustom(index, 'label', v)} />
          <Field label="Value" value={item.value} onChange={(v) => setCustom(index, 'value', v)} />
          <button type="button" onClick={() => commit(values, custom.filter((_, i) => i !== index))}>{tr('Remove')}</button>
        </div>
      ))}
      <button type="button" onClick={() => commit(values, [...custom, { label: '', value: '' }])}>{tr('+ Add other field')}</button>
    </fieldset>
  );
}
