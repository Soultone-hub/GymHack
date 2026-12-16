import { Dialog } from './Dialog';
import React, { useEffect, useRef } from 'react';
import { Exercise } from '../types';
import { TARGET_FRENCH_MAP, EQUIPMENT_FRENCH_MAP } from '../data/categories';
import { Search, X, ArrowRight, Loader2 } from 'lucide-react';

interface SearchOverlayProps {
  isOpen: boolean;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  onClose: () => void;
  exercises: Exercise[];
  isLoading: boolean;
  onSelectExercise: (ex: Exercise) => void;
}

export const SearchOverlay: React.FC<SearchOverlayProps> = ({
  isOpen,
  searchQuery,
  onSearchChange,
  onClose,
  exercises,
  isLoading,
  onSelectExercise,
}) => {
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      inputRef.current?.focus();
    } else {
      onSearchChange('');
    }
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <Dialog title="Rechercher un exercice" onClose={onClose}>
      {/* Search Input Row */}
      <div className="flex items-center gap-3 mb-4">
        <div className="flex-1 relative">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-black" />
          <input
            ref={inputRef}
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Rechercher un exercice…"
            aria-label="Rechercher un exercice" className="field pl-10"
          />
        </div>
        <button
          onClick={onClose}
          aria-label="Fermer" className="icon-btn"
        >
          <X className="w-5 h-5 text-black" />
        </button>
      </div>

      {/* Results */}
      <div className="overflow-y-auto no-scrollbar">
        {!searchQuery.trim() ? (
          <div className="p-6 text-center">
            <p className="font-mono text-[11px] font-bold text-zinc-600 uppercase tracking-wider">
              Tapez pour rechercher parmi 1 324 exercices
            </p>
          </div>
        ) : isLoading ? (
          <div className="p-6 flex items-center justify-center gap-2">
            <Loader2 className="w-4 h-4 animate-spin text-black" />
            <span className="font-mono text-[11px] font-bold text-zinc-500 uppercase">Chargement…</span>
          </div>
        ) : exercises.length === 0 ? (
          <div className="p-6 text-center">
            <p className="font-body font-bold text-sm text-black">Aucun résultat pour "{searchQuery}"</p>
          </div>
        ) : (
          <div className="divide-y divide-zinc-300">
            {/* Counter */}
            <div className="px-3 py-2 bg-accent rounded-lg">
              <span className="font-mono text-xs font-bold uppercase tracking-wider">
                {exercises.length} résultat{exercises.length > 1 ? 's' : ''}
              </span>
            </div>
            {exercises.map((ex) => (
              <button
                key={ex.id}
                onClick={() => { onSelectExercise(ex); onClose(); }}
                className="w-full flex items-center gap-3 px-1 py-3.5 bg-white hover:bg-zinc-50 transition-colors text-left nb-press"
              >
                {/* Thumbnail */}
                {(ex.gif_url || ex.image_url) && (
                  <div className="w-10 h-10 rounded-lg overflow-hidden bg-zinc-100 shrink-0 border-2 border-black">
                    <img
                      src={ex.gif_url ?? ex.image_url ?? ''}
                      alt={ex.name}
                      className="w-full h-full object-cover"
                      loading="lazy"
                    />
                  </div>
                )}
                <div className="flex-1 min-w-0">
                  <p className="font-body font-bold text-sm text-black truncate">{ex.name}</p>
                  <div className="flex items-center gap-1.5 mt-0.5">
                    <span className="font-mono text-xs text-black truncate">
                      {TARGET_FRENCH_MAP[ex.target] ?? ex.target}
                    </span>
                    <span className="font-mono text-xs text-zinc-500">·</span>
                    <span className="text-xs text-zinc-600 truncate">
                      {EQUIPMENT_FRENCH_MAP[ex.equipment] ?? ex.equipment}
                    </span>
                  </div>
                </div>
                <ArrowRight className="w-4 h-4 text-zinc-400 shrink-0" />
              </button>
            ))}
          </div>
        )}
      </div>
    </Dialog>
  );
};
