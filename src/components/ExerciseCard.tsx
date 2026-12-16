import React from 'react';
import { Exercise } from '../types';
import { TARGET_FRENCH_MAP, EQUIPMENT_FRENCH_MAP } from '../data/categories';
import { ExerciseVisual } from './ExerciseVisual';
import { Heart, Plus } from 'lucide-react';

interface ExerciseCardProps {
  exercise: Exercise;
  isFavorite: boolean;
  onSelect: (exercise: Exercise) => void;
  onToggleFavorite: (e: React.MouseEvent, exercise: Exercise) => void;
  onAddToWorkout: (e: React.MouseEvent, exercise: Exercise) => void;
}

export const ExerciseCard: React.FC<ExerciseCardProps> = ({
  exercise,
  isFavorite,
  onSelect,
  onToggleFavorite,
  onAddToWorkout,
}) => {
  const target = TARGET_FRENCH_MAP[exercise.target] ?? exercise.target;
  const equipment = EQUIPMENT_FRENCH_MAP[exercise.equipment] ?? exercise.equipment;
  return (
    <article className="panel relative flex flex-col min-w-0 overflow-hidden hover:bg-zinc-50">
      <ExerciseVisual exercise={exercise} className="aspect-square border-b-2 bg-white" />
      <div className="p-3 sm:p-4">
        <h2 className="text-sm sm:text-base font-bold leading-tight">
          <button onClick={() => onSelect(exercise)} className="text-left after:absolute after:inset-0">
            {exercise.name}
          </button>
        </h2>
        <p className="mt-1.5 text-xs sm:text-sm text-zinc-600">
          <span className="font-semibold text-black">{target}</span> · {equipment}
        </p>
      </div>
      <div className="absolute top-2 right-2 flex flex-col gap-2">
        <button onClick={e => onToggleFavorite(e, exercise)} aria-pressed={isFavorite}
          className="icon-btn size-9 min-h-9 rounded-lg aria-pressed:bg-accent"
          title={isFavorite ? 'Retirer des favoris' : 'Ajouter aux favoris'}>
          <Heart size={17} className={isFavorite ? 'fill-black' : ''} />
        </button>
        <button onClick={e => onAddToWorkout(e, exercise)} className="icon-btn size-9 min-h-9 rounded-lg"
          title="Ajouter à une séance">
          <Plus size={18} />
        </button>
      </div>
    </article>
  );
};
