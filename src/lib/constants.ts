/**
 * Shared constants used across multiple components.
 * Keeping these in one place prevents value drift.
 */

export const STATS = [
  { target: 200, suffix: '+', label: 'Projets réalisés' },
  { target: 50, suffix: '+', label: 'Clients satisfaits' },
  { target: 8, suffix: '+', label: "Années d'expérience" },
  { target: 15, suffix: '+', label: 'Experts créatifs' },
] as const;
