// NOW: localStorage. LATER: the user's profile in Supabase.
const LANGUAGE = 'cv-maker:language';

export async function getLanguage() {
  try {
    return localStorage.getItem(LANGUAGE) === 'bn' ? 'bn' : 'en';
  } catch {
    return 'en';
  }
}

export async function setLanguage(language) {
  try {
    localStorage.setItem(LANGUAGE, language);
  } catch {
    // Storage is blocked: the choice lasts until the page is closed.
  }
}
