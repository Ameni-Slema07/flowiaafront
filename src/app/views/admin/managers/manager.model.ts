// src/app/views/admin/managers/manager.model.ts
export interface Manager {
  id?: number;            // optionnel pour les nouveaux managers
  nom: string;
  email: string;
  telephone: string;
  disponibilite: string;  // "Disponible", "Occupé", etc.
}
