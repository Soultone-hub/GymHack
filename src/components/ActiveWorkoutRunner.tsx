import { ExerciseVisual } from './ExerciseVisual';
import React, { useState } from 'react';
import { Exercise, WorkoutFolder } from '../types';
import { TARGET_FRENCH_MAP, EQUIPMENT_FRENCH_MAP } from '../data/categories';
import { ArrowLeft, ArrowRight, CheckCircle2, X } from 'lucide-react';

interface ActiveWorkoutRunnerProps {
  folder: WorkoutFolder;
  allExercises: Exercise[];
  onFinishWorkout: () => void;
  onClose: () => void;
}

export const ActiveWorkoutRunner: React.FC<ActiveWorkoutRunnerProps> = ({
  folder,
  allExercises,
  onFinishWorkout,
  onClose,
}) => {
  const workoutExercises = folder.exercises.flatMap((item) => {
    const ex = allExercises.find((e) => e.id === item.exerciseId);
    return ex ? [ex] : [];
  });

  const [currentIndex, setCurrentIndex] = useState(0);

  if (workoutExercises.length === 0) {
    return (
      <div className="empty-state m-5">
        Cette séance est vide. Ajoutez d’abord des exercices.
        <button onClick={onFinishWorkout} className="btn primary">Mes séances</button>
      </div>
    );
  }

  const currentEx   = workoutExercises[currentIndex];
  const targetFr    = TARGET_FRENCH_MAP[currentEx.target] ?? currentEx.target;
  const equipmentFr = EQUIPMENT_FRENCH_MAP[currentEx.equipment] ?? currentEx.equipment;
  const isLast      = currentIndex === workoutExercises.length - 1;
  const isFirst     = currentIndex === 0;

  return (
    <div className="min-h-dvh flex flex-col animate-fade-in">

      {/* Top Bar */}
      <div className="flex items-center justify-between gap-2 px-4 pt-[calc(0.75rem+env(safe-area-inset-top))] pb-3 border-b-2 border-black bg-white sticky top-0 z-10">
        <button
          onClick={onClose}
          aria-label="Quitter la séance" className="icon-btn"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="min-w-0 text-center">
          <span className="font-display text-xl block truncate">{folder.name}</span>
          <span className="font-mono text-xs text-zinc-500 uppercase tracking-wider">
            {currentIndex + 1} / {workoutExercises.length}
          </span>
        </div>

        <button
          onClick={onFinishWorkout}
          className="btn bg-black text-white hover:bg-zinc-800"
        >
          Terminer
        </button>
      </div>

      {/* Progress Bar */}
      <div className="h-2 bg-zinc-200 w-full">
        <div
          className="h-full bg-accent print-ink transition-all duration-300"
          style={{ width: `${((currentIndex + 1) / workoutExercises.length) * 100}%` }}
        />
      </div>

      {/* Exercise Content */}
      <div className="flex-1 flex flex-col px-4 pt-5 pb-[calc(1.5rem+env(safe-area-inset-bottom))] max-w-xl mx-auto w-full">

        {/* Exercise Image */}
        <ExerciseVisual exercise={currentEx} className="panel w-full h-[clamp(12rem,37dvh,24rem)] mb-5" />

        {/* Exercise Info */}
        <div className="border-2 border-black rounded-2xl p-5 bg-white nb-shadow mb-5">
          <span className="font-mono text-xs font-bold uppercase tracking-wider text-white bg-black px-2 py-0.5 rounded-md">
            Exercice {currentIndex + 1}
          </span>
          <h2 className="font-display text-3xl text-black mt-3 mb-2 leading-tight">
            {currentEx.name}
          </h2>
          <div className="flex items-center gap-2 flex-wrap">
            <span className="font-mono text-[11px] text-black bg-zinc-100 border-2 border-black px-2.5 py-1 rounded-xl nb-shadow-sm">
              {targetFr}
            </span>
            <span className="font-mono text-[11px] text-zinc-500">·</span>
            <span className="font-mono text-[11px] text-zinc-500">
              {equipmentFr}
            </span>
          </div>
        </div>

        {/* Exercise Tabs (mini) */}
        <div className="flex gap-2 overflow-x-auto no-scrollbar p-1 mb-4">
          {workoutExercises.map((ex, idx) => (
            <button
              key={ex.id}
              onClick={() => setCurrentIndex(idx)}
              className={`shrink-0 size-11 rounded-xl border-2 border-black font-mono font-bold text-xs flex items-center justify-center nb-shadow-sm nb-press transition-all ${
                idx === currentIndex
                  ? 'bg-black text-accent'
                  : idx < currentIndex
                  ? 'bg-zinc-100 text-black'
                  : 'bg-white text-zinc-600'
              }`}
            >
              {idx < currentIndex ? '✓' : idx + 1}
            </button>
          ))}
        </div>

        {/* Navigation */}
        <div className="flex gap-3 mt-auto">
          <button
            disabled={isFirst}
            onClick={() => setCurrentIndex((i) => i - 1)}
            className="btn flex-1 min-h-14 disabled:opacity-35"
          >
            <ArrowLeft className="w-5 h-5" />
            Précédent
          </button>

          {isLast ? (
            <button
              onClick={onFinishWorkout}
              className="btn primary flex-1 min-h-14"
            >
              <CheckCircle2 className="w-5 h-5" />
              Terminer
            </button>
          ) : (
            <button
              onClick={() => setCurrentIndex((i) => i + 1)}
              className="btn primary flex-1 min-h-14"
            >
              Suivant
              <ArrowRight className="w-5 h-5" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
