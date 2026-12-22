// NOW: browser print dialog. LATER: server-side PDF.
export async function exportPDF(fileName) {
  // Browsers use the page title as the suggested PDF file name.
  const title = document.title;
  if (fileName) {
    document.title = fileName;
    window.addEventListener('afterprint', () => { document.title = title; }, { once: true });
  }
  window.print();
}
