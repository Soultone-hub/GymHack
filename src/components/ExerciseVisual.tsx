import React, { useState } from 'react';
import { getCategoryInfo } from '../data/categories';
import { AnatomicalIcon } from './AnatomicalIcon';
import { Exercise } from '../types';

interface ExerciseVisualProps {
  exercise: Exercise;
  className?: string;
}

export const ExerciseVisual: React.FC<ExerciseVisualProps> = ({
  exercise,
  className = 'w-full h-60',
}) => {
  const [failedGif, setFailedGif] = useState<string>();
  const [failedImage, setFailedImage] = useState<string>();
  const category = getCategoryInfo(exercise.category);
  const gif = exercise.gif_url;
  const image = exercise.image_url;

  return (
    <div className={`relative flex items-center justify-center overflow-hidden ${className}`}>
      {gif && failedGif !== gif ? (
        <img src={gif} alt={exercise.name} loading="lazy" className="size-full object-contain"
          onError={() => setFailedGif(gif)} />
      ) : image && failedImage !== image ? (
        <img src={image} alt={exercise.name} loading="lazy" className="size-full object-contain"
          onError={() => setFailedImage(image)} />
      ) : (
        <div className="absolute inset-0 grid place-items-center bg-paper">
          <AnatomicalIcon icon={category?.icon ?? ''} className="size-1/2" />
        </div>
      )}
    </div>
  );
};
