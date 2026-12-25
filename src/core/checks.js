// Rule-based CV checks. No AI, no network. A guide only, not a real ATS.
const STOP = new Set(('a an and are as at be been but by can candidate company do etc for from good has have having if in into is it its job '
  + 'knowledge may more must of on or other our position preferred required requirement requirements responsibilities role shall should skill '
  + 'skills strong such team than that the their them they this to under up us we well who will with within work working experience year years '
  + 'you your ability able all also any both each including must need needs apply applicant applicants minimum least plus least '
  + 'looking look seeking seek someone somebody anyone everyone join joining hiring hire wanted want ideal good great excellent '
  + 'who whom whose what which where when how can could would there here about after before between into over per via '
  + 'so not no yes very just only own same such other new use used using like help ll re ve').split(' '));

// "IT" (the field) is kept apart from the word "it".
const words = (text) =>
  (text.replace(/\bIT\b/g, 'i.t').toLowerCase().match(/[\p{L}\p{N}][\p{L}\p{M}\p{N}+#./-]*/gu) || []).map((w) => w.replace(/[./-]+$/, ''));

// A light stemmer, so "managed networks" matches "manage" and "network".
// Words with digits or symbols (C++, Node.js, i.t) are left as they are.
export function stem(word) {
  if (word.length < 4 || !/^[a-z]+$/.test(word)) return word;
  let root = word.replace(/ies$|ied$/, 'y').replace(/(ss|ch|sh|x|zz)es$/, '$1').replace(/([^siu])s$/, '$1');
  const cut = root.replace(/ing$|(?<!e)ed$/, '');
  if (cut !== root && cut.length > 2 && /[aeiouy]/.test(cut)) root = cut.replace(/([bdgmnprt])\1$/, '$1');
  return root.length > 3 ? root.replace(/e$/, '').replace(/ll$/, 'l') : root;
}

const STOP_STEMS = new Set([...STOP].map(stem));

// The most repeated meaningful words of a job description.
export function keywords(text, limit = 25) {
  const found = new Map(); // stem -> the first spelling and how often it appears
  for (const word of words(text)) {
    const root = stem(word);
    if (word.length < 2 || STOP.has(word) || STOP_STEMS.has(root) || /^\d+$/.test(word)) continue;
    const entry = found.get(root) || { word, count: 0 };
    entry.count += 1;
    found.set(root, entry);
  }
  return [...found.values()].sort((a, b) => b.count - a.count).slice(0, limit).map((entry) => entry.word);
}

export function matchKeywords(cvText, jobText) {
  const have = new Set(words(cvText).flatMap((w) => [w, ...w.split(/[/-]/)]).map(stem));
  const all = keywords(jobText);
  return { found: all.filter((k) => have.has(stem(k))), missing: all.filter((k) => !have.has(stem(k))) };
}

// All visible text of a CV data object (the photo and settings are skipped).
export function cvText(value) {
  if (typeof value === 'string') return value;
  if (!value || typeof value !== 'object') return '';
  return Object.entries(value)
    .filter(([key]) => !['photo', 'country', 'id', 'order', 'hidden'].includes(key))
    .map(([, item]) => cvText(item))
    .filter(Boolean)
    .join('\n');
}

// {name} parts are filled from vars when the text is shown.
const check = (ok, good, bad, vars) => ({ ok: Boolean(ok), text: ok ? good : bad, vars });

// Dates and year ranges such as "2019 - 2023" must not count as phone numbers.
const DATES = /\b\d{4}-\d{2}-\d{2}\b|\b\d{1,2}[./-]\d{1,2}[./-](?:19|20)\d{2}\b|(?<![+\d])\b(?:19|20)\d{2}[ \t]*(?:-|–|—|to)[ \t]*(?:19|20)\d{2}\b/g;

export function hasPhone(text) {
  const clean = text
    .replace(/[০-৯]/g, (digit) => digit.charCodeAt(0) - 0x09e6) // Bangla digits
    .replace(DATES, '|');
  const candidates = clean.match(/\+?\(?\d[\d \t\u00a0().-]*\d/g) || [];
  return candidates.some((candidate) => {
    const groups = candidate.match(/\d+/g);
    const length = groups.join('').length;
    const allYears = groups.every((group) => /^(19|20)\d\d$/.test(group));
    return !allYears && length >= (candidate.startsWith('+') ? 8 : 9) && length <= 15;
  });
}

export function layoutChecks(text, { data, columns = 1 } = {}) {
  const count = words(text).length;
  const has = (pattern, list) => (data ? list?.length > 0 : pattern.test(text));
  const results = [
    check(/[^\s@]+@[^\s@]+\.[^\s@]+/.test(text), 'Email address found.', 'Add an email address.'),
    check(hasPhone(text), 'Phone number found.', 'Add a phone number.'),
    check(has(/experience|employment|internship/i, data && [...data.experience, ...(data.internships || [])]), 'Experience section found.', 'Add an Experience section (or projects and internships).'),
    check(has(/education/i, data?.education), 'Education section found.', 'Add an Education section.'),
    check(has(/skills/i, data?.skills?.filter((s) => s.trim())), 'Skills section found.', 'Add a Skills section.'),
    check(/\d+\s*%|\d+\s*\+|\b\d{1,3}\b\s+(users|people|clients|branches|sites|servers|projects|devices|members)/i.test(text),
      'Results are shown with numbers.', 'Add numbers to your work, e.g. "supported 100+ users".'),
    check(count >= 200 && count <= 900, 'Length is fine ({count} words).',
      count < 200 ? 'Too short ({count} words). Add more detail.' : 'Long ({count} words). Aim for 1–2 pages.', { count }),
  ];
  if (data) {
    results.push(check(columns < 2, 'Single column layout, easy for ATS to read.', 'Two column layout: some ATS read it in the wrong order. A one column template is safer.'));
  }
  return results;
}

// 0–100 from our own rules. With a job description, keywords count for 60%.
export function atsScore(layout, match) {
  const passed = layout.filter((r) => r.ok).length / layout.length;
  const total = match ? match.found.length + match.missing.length : 0;
  return Math.round(100 * (total ? 0.6 * (match.found.length / total) + 0.4 * passed : passed));
}

const CLICHES = ['hardworking', 'hard working', 'hard-working', 'team player', 'go-getter', 'self-motivated', 'dynamic', 'passionate', 'detail-oriented', 'synergy', 'think outside the box', 'quick learner', 'sincere', 'punctual'];

export function summaryChecks(text) {
  const count = words(text).length;
  const sentences = text.split(/[.!?।]+\s/).filter((s) => s.trim());
  const longest = Math.max(0, ...sentences.map((s) => words(s).length));
  const used = CLICHES.filter((c) => text.toLowerCase().includes(c));
  return [
    check(count >= 30 && count <= 80, 'Good length ({count} words).',
      count < 30 ? 'Too short ({count} words). Aim for 30–80.' : 'Too long ({count} words). Aim for 30–80.', { count }),
    check(!/\b(I|me|my|myself)\b/i.test(text), 'No "I" or "my".', 'Remove "I" and "my". Start with your role, e.g. "IT professional with...".'),
    check(/\d/.test(text), 'Includes a number.', 'Add a number, such as years of experience.'),
    check(used.length === 0, 'No empty buzzwords.', 'Replace these with real skills: {list}.', { list: used.join(', ') }),
    check(longest <= 30, 'Sentences are easy to read.', 'One sentence has {longest} words. Split it.', { longest }),
    check(/\b(manag|build|built|develop|design|support|maintain|lead|led|improv|deliver|configur|administ|analy|teach|sell|implement|troubleshoot|creat)\w*/i.test(text),
      'Says what you can do.', 'Say what you do, using words like "manage", "build" or "support".'),
  ];
}
