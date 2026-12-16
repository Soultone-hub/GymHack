import React from 'react';
import { CATEGORIES } from '../data/categories';
import { DumbbellArt } from '../components/DumbbellArt';
import { CategoryId, Exercise } from '../types';
import { CategoryTile } from '../components/CategoryTile';
import { SlidersHorizontal, ChevronRight } from 'lucide-react';

interface HomeViewProps {
  exercises: Exercise[];
  onSelectCategory: (categoryId: CategoryId) => void;
  onOpenEquipmentSheet: () => void;
  selectedEquipment: string[];
  onSelectExercise: (exercise: Exercise) => void;
}

export const HomeView: React.FC<HomeViewProps> = ({
  exercises,
  onSelectCategory,
  onOpenEquipmentSheet,
  selectedEquipment,
}) => {
  const getCategoryCount = (categoryId: CategoryId) =>
    exercises.filter((ex) => ex.category === categoryId).length;

  return (
    <div className="page-width page">
      <div className="flex items-center justify-between gap-2 mb-6">
        <div>
          <p className="eyebrow mb-2">Bibliothèque</p>
          <h1 className="page-title mb-4">Zones du corps</h1>
          <button onClick={onOpenEquipmentSheet} className="btn primary max-sm:px-3">
            <SlidersHorizontal size={17} />
            Équipement{selectedEquipment.length > 0 && ` (${selectedEquipment.length})`}
            <ChevronRight size={15} />
          </button>
        </div>
        <DumbbellArt className="w-[40%] sm:w-60 lg:w-72" />
      </div>
      <div className="card-grid lg:grid-cols-5">
        {CATEGORIES.map(cat => (
          <CategoryTile key={cat.id} category={cat} exerciseCount={getCategoryCount(cat.id)}
            onClick={() => onSelectCategory(cat.id)} />
        ))}
      </div>
    </div>
  );
};
