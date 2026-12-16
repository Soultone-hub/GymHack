import React from 'react';
import { CategoryId, Exercise } from '../types';
import { CATEGORIES, EQUIPMENT_FRENCH_MAP } from '../data/categories';
import { ExerciseCard } from '../components/ExerciseCard';
import { SlidersHorizontal, X, Loader2 } from 'lucide-react';

interface ExerciseListViewProps {
  exercises: Exercise[];
  isLoading?: boolean;
  selectedCategory: CategoryId | null;
  selectedEquipment: string[];
  searchQuery: string;
  onSearchChange: (query: string) => void;
  onSelectCategory: (category: CategoryId | null) => void;
  onToggleEquipment: (equipment: string) => void;
  onOpenEquipmentSheet: () => void;
  onClearFilters: () => void;
  favorites: string[];
  onToggleFavorite: (e: React.MouseEvent, exercise: Exercise) => void;
  onAddToWorkout: (e: React.MouseEvent, exercise: Exercise) => void;
  onSelectExercise: (exercise: Exercise) => void;
  onBackToHome: () => void;
}

export const ExerciseListView: React.FC<ExerciseListViewProps> = ({
  exercises,
  isLoading = false,
  selectedCategory,
  selectedEquipment,
  searchQuery,
  onSelectCategory,
  onToggleEquipment,
  onOpenEquipmentSheet,
  onClearFilters,
  favorites,
  onToggleFavorite,
  onAddToWorkout,
  onSelectExercise,
}) => {
  const activeCategoryObj = CATEGORIES.find((c) => c.id === selectedCategory);

  return (
    <div className="page-width page">
      <div className="page-heading">
        <h1 className="page-title">{activeCategoryObj?.name_fr ?? 'Exercices'}</h1>
        <button onClick={onOpenEquipmentSheet} className="btn primary">
          <SlidersHorizontal size={16} />
          Filtres{selectedEquipment.length > 0 && ` (${selectedEquipment.length})`}
        </button>
      </div>

      {/* Active Filter Pills */}
      {(selectedCategory || selectedEquipment.length > 0 || searchQuery) && (
        <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-2 mb-3">
          {selectedCategory && activeCategoryObj && (
            <span className="shrink-0 inline-flex items-center gap-1 px-2.5 py-1 rounded-lg font-mono text-xs font-bold bg-black text-white border-2 border-black nb-shadow-sm">
              {activeCategoryObj.name_fr}
              <button aria-label="Retirer la zone" onClick={() => onSelectCategory(null)} className="hover:opacity-70">
                <X className="size-4" />
              </button>
            </span>
          )}

          {selectedEquipment.map((eq) => (
            <span
              key={eq}
              className="shrink-0 inline-flex items-center gap-1 px-2.5 py-1 rounded-lg font-mono text-xs font-bold bg-zinc-100 text-black border-2 border-black nb-shadow-sm"
            >
              {EQUIPMENT_FRENCH_MAP[eq] ?? eq}
              <button aria-label={`Retirer ${EQUIPMENT_FRENCH_MAP[eq] ?? eq}`} onClick={() => onToggleEquipment(eq)} className="hover:opacity-70">
                <X className="size-4" />
              </button>
            </span>
          ))}

          <button
            onClick={onClearFilters}
            className="shrink-0 font-mono text-xs font-bold text-black underline ml-1 hover:opacity-60"
          >
            Effacer tout
          </button>
        </div>
      )}

      {/* Results Counter */}
      <div className="mb-3">
        {isLoading ? (
          <span className="flex items-center gap-1.5 font-mono text-[11px] font-medium text-zinc-500 uppercase">
            <Loader2 className="size-4 animate-spin" /> Chargement…
          </span>
        ) : (
          <span className="font-mono text-[11px] font-bold text-zinc-500 uppercase tracking-wider">
            {exercises.length} exercice{exercises.length > 1 ? 's' : ''}
          </span>
        )}
      </div>

      {/* Cards Grid */}
      {isLoading ? (
        <div className="card-grid">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="rounded-2xl bg-zinc-100 border-2 border-zinc-200 animate-pulse aspect-[4/5]" />
          ))}
        </div>
      ) : exercises.length === 0 ? (
        <div className="empty-state">
          <p className="font-display text-xl text-black mb-1">Aucun résultat</p>
          <p className="text-sm text-zinc-600 mb-4">Essayez de réinitialiser vos filtres.</p>
          <button
            onClick={onClearFilters}
            className="btn primary"
          >
            Réinitialiser
          </button>
        </div>
      ) : (
        <div className="card-grid">
          {exercises.map((ex) => (
            <ExerciseCard
              key={ex.id}
              exercise={ex}
              isFavorite={favorites.includes(ex.id)}
              onSelect={onSelectExercise}
              onToggleFavorite={onToggleFavorite}
              onAddToWorkout={onAddToWorkout}
            />
          ))}
        </div>
      )}
    </div>
  );
};
