import { CategoryInfo } from '../types';
import { AnatomicalIcon } from './AnatomicalIcon';
import { ArrowUpRight } from 'lucide-react';

interface CategoryTileProps {
  category: CategoryInfo;
  exerciseCount?: number;
  onClick: () => void;
}

export function CategoryTile({ category, exerciseCount = 0, onClick }: CategoryTileProps) {
  return (
    <button onClick={onClick}
      className="panel nb-press group relative flex flex-col text-left p-3 sm:p-4 hover:bg-[#fff9d9]">
      <span className="flex items-start justify-between w-full mb-2">
        <span className="relative inline-grid place-items-center">
          <span className="absolute inset-0 rounded-full print-ink opacity-40 -rotate-12" />
          <AnatomicalIcon icon={category.icon} className="relative w-[4.5rem] sm:w-20 group-hover:-rotate-6 transition-transform" />
        </span>
        <span className="flex flex-col items-end gap-2">
          <ArrowUpRight size={19} strokeWidth={2.5} />
          {exerciseCount > 0 && (
            <span className="rounded-md bg-black text-white px-1.5 py-0.5 text-[11px] font-mono" aria-label={`${exerciseCount} exercices`}>{exerciseCount}</span>
          )}
        </span>
      </span>
      <span className="font-bold leading-tight text-base sm:text-lg">{category.name_fr}</span>
      <span className="text-xs text-zinc-600 mt-1 leading-snug [overflow-wrap:anywhere]">{category.subtitle_fr}</span>
    </button>
  );
}
