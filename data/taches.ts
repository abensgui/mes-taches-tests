// Données synthétiques : préfixe e2e- et identifiant unique.
export function nouvelleTache(libelle = 'tache'): string {
  return `e2e-${libelle}-${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`;
}
