export default function Preview({ template, data }) {
  const { Component } = template;
  return (
    <div className="preview">
      <Component data={data} />
    </div>
  );
}
