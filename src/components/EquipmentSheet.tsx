import { Dialog } from './Dialog';
import React, { useState } from 'react';
import { EQUIPMENT_FRENCH_MAP, FREQUENT_EQUIPMENT } from '../data/categories';
import { Search, X, Check, SlidersHorizontal } from 'lucide-react';

interface EquipmentSheetProps {
  isOpen: boolean;
  selectedEquipment: string[];
  onClose: () => void;
  onSelectEquipment: (equipment: string) => void;
  onClearAll: () => void;
}

const ALL_EQUIPMENT: string[] = Object.keys(EQUIPMENT_FRENCH_MAP);

export const EquipmentSheet: React.FC<EquipmentSheetProps> = ({
  isOpen,
  selectedEquipment,
  onClose,
  onSelectEquipment,
  onClearAll,
}) => {
  const [searchQuery, setSearchQuery] = useState('');

  if (!isOpen) return null;

  const filteredEquipment = ALL_EQUIPMENT.filter((eq) => {
    const frName = (EQUIPMENT_FRENCH_MAP[eq] ?? eq).toLowerCase();
    const query  = searchQuery.toLowerCase().trim();
    return frName.includes(query) || eq.toLowerCase().includes(query);
  }).sort((a, b) => (EQUIPMENT_FRENCH_MAP[a] ?? a).localeCompare(EQUIPMENT_FRENCH_MAP[b] ?? b));

  function option(eq: string) {
    const selected = selectedEquipment.includes(eq);
    return (
      <button key={eq} onClick={() => onSelectEquipment(eq)} aria-pressed={selected}
        className="btn min-w-0 px-2.5 text-left text-[13px] justify-between aria-pressed:bg-accent">
        <span className="[overflow-wrap:anywhere]">{EQUIPMENT_FRENCH_MAP[eq] ?? eq}</span>
        {selected && <Check size={16} className="shrink-0" />}
      </button>
    );
  }

  return (
    <Dialog onClose={onClose} title="Équipement">
      <div className="flex items-center justify-between mb-4">
        <h2 className="font-display text-2xl flex items-center gap-2"><SlidersHorizontal size={20} /> Équipement</h2>
        <button onClick={onClose} className="icon-btn" aria-label="Fermer"><X size={19} /></button>
      </div>
      <div className="relative mb-4">
        <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 size-4" />
        <input value={searchQuery} onChange={e => setSearchQuery(e.target.value)}
          placeholder="Rechercher un équipement…" aria-label="Rechercher un équipement"
          className="field pl-10" />
      </div>
      <div className="overflow-y-auto -mx-1 px-1 pb-2 min-h-20">
        {!searchQuery && (
          <>
            <p className="eyebrow mb-2">Populaires</p>
            <div className="flex flex-wrap gap-2.5 mb-5">{FREQUENT_EQUIPMENT.map(option)}</div>
          </>
        )}
        <p className="eyebrow mb-2">{filteredEquipment.length ? `Tous les équipements (${filteredEquipment.length})` : 'Aucun équipement trouvé'}</p>
        <div className="grid grid-cols-2 gap-2.5">{filteredEquipment.map(option)}</div>
      </div>
      <div className="flex items-center justify-between gap-3 pt-4 border-t-2 mt-2">
        <button onClick={onClearAll} className="text-sm font-semibold underline">
          Effacer tout ({selectedEquipment.length})
        </button>
        <button onClick={onClose} className="btn primary">Appliquer</button>
      </div>
    </Dialog>
  );
};
