// The user's own sections, drawn with a template's Section. Call it inside <Arrange>.
export default function customSections(data, Section, className) {
  return (data.custom || []).map((section) => {
    const lines = (section.bullets || []).filter((line) => line.trim());
    return (
      <Section
        key={section.id}
        sid={section.id}
        title={section.title || 'Other'}
        className={className}
        items={lines.length ? [section] : []}
        render={() => <ul>{lines.map((line, i) => <li key={i}>{line}</li>)}</ul>}
      />
    );
  });
}
