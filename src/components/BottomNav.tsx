import React from 'react';
import { ViewMode } from '../types';
import { LayoutGrid, Dumbbell, FolderKanban, Heart, Play } from 'lucide-react';

interface BottomNavProps {
  currentView: ViewMode;
  onNavigate: (view: ViewMode) => void;
  favoritesCount: number;
  workoutsCount: number;
  hasActiveSession?: boolean;
  onLaunchActiveSession?: () => void;
}

export const BottomNav: React.FC<BottomNavProps> = ({
  currentView,
  onNavigate,
  favoritesCount,
  workoutsCount,
  hasActiveSession = false,
  onLaunchActiveSession,
}) => {
  const tabs = [
    { id: 'home' as ViewMode, icon: LayoutGrid, label: 'Zones' },
    { id: 'list' as ViewMode, icon: Dumbbell, label: 'Exercices' },
    { id: 'workouts' as ViewMode, icon: FolderKanban, label: 'Séances', count: workoutsCount },
    { id: 'favorites' as ViewMode, icon: Heart, label: 'Favoris', count: favoritesCount },
  ];

  return (
    <nav aria-label="Navigation principale" className="fixed bottom-[calc(.75rem+env(safe-area-inset-bottom))] inset-x-3 z-40 max-w-xl mx-auto">
      {hasActiveSession && onLaunchActiveSession && (
        <button onClick={onLaunchActiveSession} className="btn bg-black text-white hover:bg-zinc-800 w-full mb-2">
          <Play size={16} className="fill-accent text-accent" />
          Séance en cours
          <span className="ml-auto text-accent">Reprendre →</span>
        </button>
      )}
      <div className="panel grid grid-cols-4 gap-1 p-1.5">
        {tabs.map(({ id, icon: Icon, label, count }) => {
          const active = currentView === id || (id === 'list' && currentView === 'detail');
          return (
            <button key={id} onClick={() => onNavigate(id)} aria-current={active ? 'page' : undefined}
              className={`flex flex-col items-center justify-center gap-1 min-h-14 rounded-[10px] text-[11px] sm:text-xs font-bold transition-colors ${active
                ? 'bg-black text-white' : 'text-zinc-600 hover:bg-zinc-100'}`}>
              <span className="relative">
                <Icon size={20} strokeWidth={2.3} className={active ? 'text-accent' : ''} />
                {!!count && (
                  <span className="absolute -top-1 left-4 rounded-full border bg-accent px-1 min-w-4 text-[10px] text-black">
                    {count > 99 ? '99+' : count}
                  </span>
                )}
              </span>
              <span>{label}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
};
