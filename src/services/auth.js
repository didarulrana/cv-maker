// NOW: guest only. LATER: Supabase Auth.
export async function getCurrentUser() {
  return { id: 'guest', name: 'Guest', isGuest: true };
}
