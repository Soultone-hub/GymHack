import { Dialog } from './Dialog';
import React, { useState } from 'react';
import { Exercise, WorkoutFolder } from '../types';
import { X, Plus, FolderPlus, Check, Dumbbell } from 'lucide-react';

interface AddToWorkoutModalProps {
  exercise: Exercise | null;
  folders: WorkoutFolder[];
  onClose: () => void;
  onCreateFolderAndAdd: (folderName: string, exerciseId: string) => void;
  onToggleExerciseInFolder: (folderId: string, exerciseId: string) => void;
}

export const AddToWorkoutModal: React.FC<AddToWorkoutModalProps> = ({
  exercise,
  folders,
  onClose,
  onCreateFolderAndAdd,
  onToggleExerciseInFolder,
}) => {
  const [newFolderName, setNewFolderName] = useState('');
  const [isCreating, setIsCreating] = useState(false);

  if (!exercise) return null;

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newFolderName.trim()) return;
    onCreateFolderAndAdd(newFolderName.trim(), exercise.id);
    setNewFolderName('');
    setIsCreating(false);
  };

  return (
    <Dialog title="Ajouter à une séance" onClose={onClose}>
      {/* Header */}
      <div className="flex items-center justify-between gap-3 mb-4 border-b-2 border-black pb-3">
        <div>
          <span className="font-mono text-xs font-bold uppercase text-zinc-500 tracking-wider">
            Ajouter à une séance
          </span>
          <h3 className="font-body font-bold text-base text-black line-clamp-1">
            {exercise.name}
          </h3>
        </div>
        <button
          onClick={onClose}
          aria-label="Fermer" className="icon-btn"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      {/* Existing Folders List */}
      <div className="space-y-3 p-1 mb-4">
        {folders.length === 0 ? (
          <div className="p-4 text-center border-2 border-black border-dashed rounded-xl bg-zinc-50 font-body text-xs text-zinc-500">
            Aucune séance créée pour le moment.
          </div>
        ) : (
          folders.map((folder) => {
            const containsExercise = folder.exercises.some(
              (item) => item.exerciseId === exercise.id
            );
            return (
              <button
                key={folder.id}
                onClick={() => onToggleExerciseInFolder(folder.id, exercise.id)}
                className={`w-full p-3 rounded-xl border-2 border-black flex items-center justify-between transition-all nb-shadow-sm nb-press ${
                  containsExercise
                    ? 'bg-accent text-black font-bold'
                    : 'bg-white text-black hover:bg-zinc-50'
                }`}
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div className="shrink-0 w-8 h-8 rounded-lg flex items-center justify-center bg-black text-white border-2 border-black shadow-[1px_1px_0px_0px_rgba(0,0,0,1)]">
                    <Dumbbell className="w-4 h-4" />
                  </div>
                  <div className="text-left">
                    <p className="font-body font-bold text-sm text-black leading-none">
                      {folder.name}
                    </p>
                    <p className="font-mono text-xs text-zinc-500 mt-1">
                      {folder.exercises.length} exercice{folder.exercises.length > 1 ? 's' : ''}
                    </p>
                  </div>
                </div>

                {containsExercise ? (
                  <span className="flex items-center gap-1 font-mono text-xs font-bold bg-black text-white border border-black px-1.5 py-0.5 rounded-md">
                    <Check className="w-3.5 h-3.5" /> OK
                  </span>
                ) : (
                  <Plus className="w-4 h-4 text-black" />
                )}
              </button>
            );
          })
        )}
      </div>

      {/* Create Folder Form / Trigger */}
      {isCreating ? (
        <form onSubmit={handleCreate} className="space-y-3 pt-2 border-t-2 border-black">
          <input
            type="text"
            value={newFolderName}
            onChange={(e) => setNewFolderName(e.target.value)}
            placeholder="Nom de la nouvelle séance (ex: Push Force)"
            autoFocus
            aria-label="Nom de la nouvelle séance" className="field"
          />
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => setIsCreating(false)}
              className="flex-1 py-2 rounded-xl border-2 border-black bg-zinc-100 text-black font-body font-bold text-xs nb-shadow-sm nb-press"
            >
              Annuler
            </button>
            <button
              type="submit"
              className="flex-1 py-2 rounded-xl border-2 border-black bg-black text-white font-body font-bold text-xs nb-shadow-sm nb-press hover:bg-zinc-800 transition-colors"
            >
              Créer et ajouter
            </button>
          </div>
        </form>
      ) : (
        <button
          onClick={() => setIsCreating(true)}
          className="btn primary w-full"
        >
          <FolderPlus className="w-4 h-4" /> Créer une nouvelle séance
        </button>
      )}
    </Dialog>
  );
};
