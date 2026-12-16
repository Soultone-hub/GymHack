import React from 'react';
import { Exercise } from '../types';
import { TARGET_FRENCH_MAP, EQUIPMENT_FRENCH_MAP, CATEGORIES } from '../data/categories';
import { ExerciseVisual } from '../components/ExerciseVisual';
import { TempoGuideWidget } from '../components/TempoGuideWidget';
import { ArrowLeft, Heart, Plus, ShieldCheck } from 'lucide-react';

interface ExerciseDetailViewProps {
  exercise: Exercise;
  isFavorite: boolean;
  onBack: () => void;
  onToggleFavorite: (exercise: Exercise) => void;
  onAddToWorkout: (exercise: Exercise) => void;
}

export const ExerciseDetailView: React.FC<ExerciseDetailViewProps> = ({
  exercise,
  isFavorite,
  onBack,
  onToggleFavorite,
  onAddToWorkout,
}) => {
  const categoryObj = CATEGORIES.find((c) => c.id === exercise.category);
  const targetFr    = TARGET_FRENCH_MAP[exercise.target] ?? exercise.target;
  const equipmentFr = EQUIPMENT_FRENCH_MAP[exercise.equipment] ?? exercise.equipment;

  const steps: string[] =
    exercise.instruction_steps?.fr ??
    exercise.instruction_steps?.en ??
    [];

  return (
    <div className="page-width page max-w-3xl">
      <div className="page-heading">
        <button onClick={onBack} className="btn">
          <ArrowLeft size={17} /> Retour
        </button>
        <span className="eyebrow">{categoryObj?.name_fr ?? exercise.body_part}</span>
      </div>
      <ExerciseVisual exercise={exercise} className="panel w-full h-[clamp(14rem,36dvh,25rem)] mb-6" />
      <h1 className="page-title mb-4">{exercise.name}</h1>
      <dl className="grid grid-cols-2 gap-3 mb-5">
        {['Cible', 'Équipement'].map((name, i) => (
          <div key={name} className="panel p-3.5">
            <dt className="eyebrow mb-1">{name}</dt>
            <dd className="text-sm font-bold [overflow-wrap:anywhere]">{i ? equipmentFr : targetFr}</dd>
          </div>
        ))}
      </dl>
      <div className="flex gap-3 mb-6">
        <button onClick={() => onToggleFavorite(exercise)} aria-pressed={isFavorite}
          aria-label={isFavorite ? 'Retirer des favoris' : 'Ajouter aux favoris'}
          className="icon-btn size-12 aria-pressed:bg-accent">
          <Heart size={21} className={isFavorite ? 'fill-black' : ''} />
        </button>
        <button onClick={() => onAddToWorkout(exercise)} className="btn primary flex-1">
          <Plus size={19} /> Ajouter à une séance
        </button>
      </div>

      {/* Step-by-Step Instructions */}
      <div className="bg-white rounded-2xl p-5 border-2 border-black nb-shadow mb-6">
        <div className="flex items-center gap-2 mb-4">
          <ShieldCheck className="w-5 h-5 text-black" />
          <h3 className="font-bold text-base text-black">
            Instructions de mouvement
          </h3>
        </div>

        {steps.length > 0 ? (
          <ol className="space-y-4 font-body text-sm text-black">
            {steps.map((step, idx) => (
              <li key={idx} className="flex items-start gap-3.5">
                <span className="w-6 h-6 rounded-lg bg-black border-2 border-black text-white font-mono font-bold text-xs flex items-center justify-center shrink-0 mt-0.5 shadow-[1px_1px_0px_0px_rgba(0,0,0,1)]">
                  {idx + 1}
                </span>
                <p className="leading-relaxed text-zinc-800 pt-0.5">{step}</p>
              </li>
            ))}
          </ol>
        ) : (
          <p className="font-body text-sm text-zinc-400 italic">Aucune instruction disponible.</p>
        )}

        {/* Secondary Muscles */}
        {exercise.secondary_muscles && exercise.secondary_muscles.length > 0 && (
          <div className="mt-5 pt-4 border-t-2 border-black flex items-center gap-2 text-xs">
            <span className="font-mono font-bold uppercase text-[11px] text-zinc-500">
              Synergistes
            </span>
            <span className="font-body font-semibold text-black">
              {exercise.secondary_muscles.join(' · ')}
            </span>
          </div>
        )}
      </div>

      {/* Execution Advice Widget */}
      <TempoGuideWidget exerciseName={exercise.name} />

    </div>
  );
};
