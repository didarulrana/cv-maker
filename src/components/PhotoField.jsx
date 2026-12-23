import { useT } from './i18n.jsx';
const MAX = 400; // px, keeps the saved CV small

export default function PhotoField({ value, onChange }) {
  const tr = useT();
  async function pick(event) {
    const input = event.target;
    const file = input.files[0];
    if (!file) return;
    try {
      const image = await createImageBitmap(file);
      const scale = Math.min(1, MAX / Math.max(image.width, image.height));
      const canvas = document.createElement('canvas');
      canvas.width = Math.round(image.width * scale);
      canvas.height = Math.round(image.height * scale);
      const context = canvas.getContext('2d');
      context.fillStyle = '#fff';
      context.fillRect(0, 0, canvas.width, canvas.height);
      context.drawImage(image, 0, 0, canvas.width, canvas.height);
      onChange(canvas.toDataURL('image/jpeg', 0.85));
    } catch {
      alert(tr('Could not read this image'));
    }
    input.value = '';
  }

  return (
    <div className="field">
      <span>{tr('Photo (optional)')}</span>
      <input type="file" accept="image/*" onChange={pick} />
      {value && (
        <div className="actions">
          <img src={value} alt="" width="64" />
          <button type="button" onClick={() => onChange('')}>{tr('Remove photo')}</button>
        </div>
      )}
    </div>
  );
}
