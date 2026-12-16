import React from 'react';
import { Exercise } from '../types';
import { ExerciseCard } from '../components/ExerciseCard';

interface FavoritesViewProps {
  favoriteExercises: Exercise[];
  onSelectExercise: (exercise: Exercise) => void;
  onRemoveFavorite: (e: React.MouseEvent, exercise: Exercise) => void;
  onAddToWorkout: (e: React.MouseEvent, exercise: Exercise) => void;
}

export const FavoritesView: React.FC<FavoritesViewProps> = ({
  favoriteExercises,
  onSelectExercise,
  onRemoveFavorite,
  onAddToWorkout,
}) => {
  return (
    <div className="page-width page">
      <div className="page-heading">
        <h1 className="page-title">Mes favoris</h1>
        <span className="eyebrow">{favoriteExercises.length} exercice{favoriteExercises.length > 1 && 's'}</span>
      </div>
      {favoriteExercises.length === 0 ? (
        <div className="empty-state">
          <img src="/kettlebell.webp" alt="" className="size-32 mb-2" />
          <h2 className="font-display text-2xl">Aucun favori</h2>
          <p className="text-sm text-zinc-600">Touchez le cœur d’un exercice pour le retrouver ici.</p>
        </div>
      ) : (
        <div className="card-grid">
          {favoriteExercises.map(exercise => (
            <ExerciseCard key={exercise.id} exercise={exercise} isFavorite
              onSelect={onSelectExercise} onToggleFavorite={onRemoveFavorite} onAddToWorkout={onAddToWorkout} />
          ))}
        </div>
      )}
    </div>
  );
};
