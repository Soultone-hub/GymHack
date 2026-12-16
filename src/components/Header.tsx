import { Dumbbell, LogOut, Search } from 'lucide-react';

interface HeaderProps {
  onSearchClick: () => void;
  onSignOut: () => void;
}

export function Header({ onSearchClick, onSignOut }: HeaderProps) {
  return (
    <header className="sticky top-0 z-40 border-b-2 border-black bg-white pt-[env(safe-area-inset-top)]">
      <div className="page-width flex items-center gap-3 py-3">
        <div className="flex items-center gap-2.5 mr-auto">
          <div className="size-10 grid place-items-center bg-accent rounded-xl border-2 nb-shadow-sm">
            <Dumbbell size={23} strokeWidth={2.6} />
          </div>
          <span className="wordmark text-[32px]">GymHack</span>
        </div>
        <button onClick={onSearchClick} aria-label="Rechercher un exercice" className="btn max-sm:px-0 max-sm:size-11">
          <Search size={19} /><span className="hidden sm:inline">Rechercher</span>
        </button>
        <button onClick={onSignOut} title="Se déconnecter" aria-label="Se déconnecter"
          className="size-11 rounded-xl grid place-items-center text-zinc-600 hover:bg-zinc-100 hover:text-black">
          <LogOut size={20} />
        </button>
      </div>
    </header>
  );
}
