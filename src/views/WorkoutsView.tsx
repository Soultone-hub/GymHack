import { Dialog } from '../components/Dialog';
import React, { useState } from 'react';
import { WorkoutFolder, Exercise } from '../types';
import { TARGET_FRENCH_MAP, EQUIPMENT_FRENCH_MAP } from '../data/categories';
import { Plus, Trash2, Edit3, Dumbbell, Play, ChevronRight, X, ArrowLeft, MoveUp, MoveDown } from 'lucide-react';

interface WorkoutsViewProps {
  folders: WorkoutFolder[];
  allExercises: Exercise[];
  onCreateFolder: (name: string) => void;
  onRenameFolder: (folderId: string, newName: string) => void;
  onDeleteFolder: (folderId: string) => void;
  onRemoveExerciseFromFolder: (folderId: string, exerciseId: string) => void;
  onReorderExercisesInFolder: (folderId: string, fromIndex: number, toIndex: number) => void;
  onStartSession: (folder: WorkoutFolder) => void;
  onSelectExercise: (exercise: Exercise) => void;
}

export const WorkoutsView: React.FC<WorkoutsViewProps> = ({
  folders,
  allExercises,
  onCreateFolder,
  onRenameFolder,
  onDeleteFolder,
  onRemoveExerciseFromFolder,
  onReorderExercisesInFolder,
  onStartSession,
  onSelectExercise,
}) => {
  const [activeFolderId, setActiveFolderId] = useState<string | null>(null);
  const [isCreating, setIsCreating] = useState(false);
  const [newFolderName, setNewFolderName] = useState('');
  const [editingFolderId, setEditingFolderId] = useState<string | null>(null);
  const [editingName, setEditingName] = useState('');
  const [deletingFolderId, setDeletingFolderId] = useState<string | null>(null);

  const activeFolder = folders.find((f) => f.id === activeFolderId);

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newFolderName.trim()) return;
    onCreateFolder(newFolderName.trim());
    setNewFolderName('');
    setIsCreating(false);
  };

  const handleRenameSubmit = (folderId: string) => {
    if (editingName.trim()) onRenameFolder(folderId, editingName.trim());
    setEditingFolderId(null);
  };

  return (
    <div className="page-width page max-w-3xl">
      {!activeFolder && (
        <div className="page-heading">
          <h1 className="page-title">Mes séances</h1>
          {!isCreating && (
            <button onClick={() => setIsCreating(true)} className="btn primary max-sm:px-3" aria-label="Nouvelle séance">
              <Plus size={18} /> Nouvelle
            </button>
          )}
        </div>
      )}

      {/* New Folder Creation Form */}
      {isCreating && (
        <form onSubmit={handleCreate} className="bg-white rounded-2xl p-4 border-2 border-black nb-shadow mb-5 space-y-3">
          <p className="font-mono text-xs font-bold text-black uppercase tracking-wider">
            Nommer la séance
          </p>
          <input
            type="text"
            value={newFolderName}
            onChange={(e) => setNewFolderName(e.target.value)}
            placeholder="ex: Push · Force & Volume"
            autoFocus
            aria-label="Nom de la séance" className="field"
          />
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => setIsCreating(false)}
              className="flex-1 py-2.5 rounded-xl border-2 border-black bg-zinc-100 text-black font-body font-bold text-xs nb-shadow-sm nb-press"
            >
              Annuler
            </button>
            <button
              type="submit"
              className="flex-1 py-2.5 rounded-xl border-2 border-black bg-black text-white font-body font-bold text-xs nb-shadow-sm nb-press hover:bg-zinc-800 transition-colors"
            >
              Créer
            </button>
          </div>
        </form>
      )}

      {/* Delete Confirmation Modal */}
      {deletingFolderId && (
        <Dialog title="Supprimer la séance" onClose={() => setDeletingFolderId(null)}>
          <div className="space-y-3">
            <h3 className="font-display text-xl text-black">Supprimer ?</h3>
            <p className="font-body text-sm text-zinc-600">
              Cette séance et sa liste d'exercices seront définitivement supprimées.
            </p>
            <div className="flex gap-2 pt-2">
              <button
                onClick={() => setDeletingFolderId(null)}
                className="flex-1 py-2.5 rounded-xl border-2 border-black bg-zinc-100 text-black font-body font-bold text-xs nb-shadow-sm nb-press"
              >
                Annuler
              </button>
              <button
                onClick={() => {
                  onDeleteFolder(deletingFolderId);
                  if (activeFolderId === deletingFolderId) setActiveFolderId(null);
                  setDeletingFolderId(null);
                }}
                className="flex-1 py-2.5 rounded-xl border-2 border-black bg-black text-white font-body font-bold text-xs nb-shadow-sm nb-press hover:bg-zinc-800 transition-colors"
              >
                Supprimer
              </button>
            </div>
          </div>
        </Dialog>
      )}

      {/* Folder Detail View */}
      {activeFolder ? (
        <div className="space-y-4">
          {/* Back + Actions */}
          <div className="flex items-center justify-between">
            <button
              onClick={() => setActiveFolderId(null)}
              className="flex items-center gap-1.5 font-body font-bold text-xs text-black bg-white px-3 py-2 rounded-xl border-2 border-black nb-shadow-sm nb-press"
            >
              <ArrowLeft className="w-3.5 h-3.5" /> Mes séances
            </button>
            <div className="flex items-center gap-2">
              <button
                onClick={() => { setEditingFolderId(activeFolder.id); setEditingName(activeFolder.name); }}
                aria-label="Renommer la séance" className="icon-btn"
              >
                <Edit3 className="w-4 h-4" />
              </button>
              <button
                onClick={() => setDeletingFolderId(activeFolder.id)}
                aria-label="Supprimer la séance" className="icon-btn"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Folder Title Card */}
          <div className="bg-white rounded-2xl p-4 border-2 border-black nb-shadow">
            {editingFolderId === activeFolder.id ? (
              <div className="flex gap-2">
                <input
                  type="text"
                  value={editingName}
                  onChange={(e) => setEditingName(e.target.value)}
                  aria-label="Nouveau nom" className="field flex-1"
                />
                <button
                  onClick={() => handleRenameSubmit(activeFolder.id)}
                  className="px-3 py-1.5 rounded-xl border-2 border-black bg-black text-white font-mono text-xs font-bold nb-press"
                >
                  OK
                </button>
              </div>
            ) : (
              <div>
                <h2 className="font-display text-2xl text-black leading-tight">{activeFolder.name}</h2>
                <p className="font-mono text-[11px] text-zinc-500 uppercase tracking-wider mt-1">
                  {activeFolder.exercises.length} EXERCICE{activeFolder.exercises.length > 1 ? 'S' : ''}
                </p>
              </div>
            )}

            {/* Start Session Button */}
            {activeFolder.exercises.length > 0 && (
              <button
                onClick={() => onStartSession(activeFolder)}
                className="btn primary w-full mt-4 min-h-12"
              >
                <Play className="size-5 fill-black" />
                <span>Démarrer la séance</span>
              </button>
            )}
          </div>

          {/* Exercise List */}
          <div className="space-y-2">
            <p className="font-mono text-[11px] font-bold text-zinc-500 uppercase tracking-wider">
              Exercices ({activeFolder.exercises.length})
            </p>

            {activeFolder.exercises.length === 0 ? (
              <div className="p-8 text-center border-2 border-black border-dashed rounded-2xl bg-zinc-50">
                <p className="font-body text-sm font-bold text-black">Aucun exercice</p>
                <p className="font-body text-sm text-zinc-500 mt-1">Parcourez la bibliothèque et cliquez sur "+" pour en ajouter.</p>
              </div>
            ) : (
              activeFolder.exercises.map((item, idx) => {
                const ex = allExercises.find((e) => e.id === item.exerciseId);
                if (!ex) return null;
                return (
                  <div
                    key={ex.id}
                    className="p-3.5 bg-white rounded-2xl border-2 border-black nb-shadow flex items-center justify-between gap-3"
                  >
                    <button onClick={() => onSelectExercise(ex)} className="flex-1 min-w-0 cursor-pointer text-left">
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-xs font-bold text-white bg-black px-2 py-0.5 rounded-md">
                          #{idx + 1}
                        </span>
                        <h4 className="font-body font-bold text-sm text-black">{ex.name}</h4>
                      </div>
                      <p className="font-mono text-xs text-zinc-500 mt-1">
                        {TARGET_FRENCH_MAP[ex.target]} · {EQUIPMENT_FRENCH_MAP[ex.equipment]}
                      </p>
                    </button>

                    <div className="flex items-center gap-1">
                      <div className="flex flex-col">
                        <button
                          aria-label="Monter" disabled={idx === 0}
                          onClick={() => onReorderExercisesInFolder(activeFolder.id, idx, idx - 1)}
                          className="p-2 text-zinc-600 hover:text-black disabled:opacity-20"
                        >
                          <MoveUp className="w-3.5 h-3.5" />
                        </button>
                        <button
                          aria-label="Descendre" disabled={idx === activeFolder.exercises.length - 1}
                          onClick={() => onReorderExercisesInFolder(activeFolder.id, idx, idx + 1)}
                          className="p-2 text-zinc-600 hover:text-black disabled:opacity-20"
                        >
                          <MoveDown className="w-3.5 h-3.5" />
                        </button>
                      </div>
                      <button
                        aria-label="Retirer de la séance" onClick={() => onRemoveExerciseFromFolder(activeFolder.id, ex.id)}
                        className="p-2 text-black hover:bg-zinc-100 rounded-lg border-2 border-transparent hover:border-black transition-all nb-press"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>
      ) : (
        /* Folder List */
        <div className="space-y-3">
          {folders.length === 0 ? (
            <div className="empty-state">
              <img className="size-32 mb-2" alt="" src="/kettlebell.webp" />
              <h2 className="font-display text-2xl">Aucune séance</h2>
              <p className="text-sm text-zinc-600">Créez votre première séance pour regrouper vos exercices.</p>
            </div>
          ) : (
            folders.map((folder) => (
              <div key={folder.id} className="panel flex items-center gap-3 p-3.5 sm:p-4">
                <button className="flex flex-1 min-w-0 items-center gap-3 text-left group" onClick={() => setActiveFolderId(folder.id)}>
                  <span className="grid place-items-center shrink-0 size-11 rounded-xl bg-black text-accent">
                    <Dumbbell size={22} />
                  </span>
                  <span className="flex-1 min-w-0">
                    <span className="block font-bold leading-tight group-hover:underline [overflow-wrap:anywhere]">{folder.name}</span>
                    <span className="eyebrow">{folder.exercises.length} exercice{folder.exercises.length > 1 && 's'}</span>
                  </span>
                  <ChevronRight size={18} className="text-zinc-500 shrink-0" />
                </button>
                {folder.exercises.length > 0 && (
                  <button onClick={() => onStartSession(folder)} aria-label={`Démarrer ${folder.name}`} className="icon-btn primary">
                    <Play size={17} className="fill-black" />
                  </button>
                )}
              </div>
            ))
          )}
        </div>
      )}

    </div>
  );
};
