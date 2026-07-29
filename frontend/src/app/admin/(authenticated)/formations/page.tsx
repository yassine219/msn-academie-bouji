'use client';

import { useEffect, useState, useCallback } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { getFormations, deleteFormation, publishFormation, archiveFormation, draftFormation, resolveImageUrl } from '@/lib/api/admin';
import type { FormationResponseDto } from '@/lib/types/admin';
import { ApiError } from '@/lib/api/admin';

const rowVariants = {
  initial: { opacity: 0, y: 8, scale: 0.97 },
  animate: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.24, ease: 'easeOut' as const } },
  exit: { opacity: 0, scale: 0.96, transition: { duration: 0.2 } },
} as const;

export default function AdminFormationsPage() {
  const [formations, setFormations] = useState<FormationResponseDto[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');
  const [successMessage, setSuccessMessage] = useState('');
  const [highlightId, setHighlightId] = useState<string | null>(null);

  const fetchFormations = useCallback(async () => {
    try {
      const data = await getFormations();
      setFormations(data);
    } catch (err) {
      if (err instanceof ApiError) {
        setError(err.message);
      } else {
        setError('Erreur lors du chargement des formations');
      }
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => { fetchFormations(); }, [fetchFormations]);

  // Auto-dismiss messages
  useEffect(() => {
    if (!successMessage) return;
    const t = setTimeout(() => setSuccessMessage(''), 3000);
    return () => clearTimeout(t);
  }, [successMessage]);
  useEffect(() => {
    if (!error) return;
    const t = setTimeout(() => setError(''), 5000);
    return () => clearTimeout(t);
  }, [error]);

  const handleDelete = async (id: string) => {
    if (!confirm('Êtes-vous sûr de vouloir supprimer cette formation ?')) return;

    try {
      await deleteFormation(id);
      setSuccessMessage('Formation supprimée avec succès');
      await fetchFormations();
    } catch (err) {
      if (err instanceof ApiError) {
        setError(err.message);
      } else {
        setError('Erreur lors de la suppression');
      }
    }
  };

  const handleStatusChange = async (id: string, action: 'publish' | 'archive' | 'draft') => {
    try {
      if (action === 'publish') {
        await publishFormation(id);
        setSuccessMessage('Formation publiée');
      } else if (action === 'archive') {
        await archiveFormation(id);
        setSuccessMessage('Formation archivée');
      } else {
        await draftFormation(id);
        setSuccessMessage('Formation mise en brouillon');
      }
      setHighlightId(id);
      await fetchFormations();
      setTimeout(() => setHighlightId(null), 600);
    } catch (err) {
      if (err instanceof ApiError) {
        setError(err.message);
      } else {
        setError('Erreur lors du changement de statut');
      }
    }
  };

  const statusBadge = (status: FormationResponseDto['status']) => {
    const map = {
      PUBLISHED: 'bg-emerald-50 text-emerald-700 ring-emerald-600/20',
      DRAFT: 'bg-amber-50 text-amber-700 ring-amber-600/20',
      ARCHIVED: 'bg-slate-100 text-slate-600 ring-slate-500/20',
    } as const;
    const labels = { PUBLISHED: 'Publié', DRAFT: 'Brouillon', ARCHIVED: 'Archivé' } as const;
    return (
      <span className={`inline-flex items-center px-2 py-0.5 text-[11px] font-semibold rounded-full ring-1 ring-inset ${map[status]}`}>
        {labels[status]}
      </span>
    );
  };

  return (
    <div>
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Formations</h1>
          <p className="mt-1 text-sm text-slate-500">Gérez les formations du centre</p>
        </div>
        <Link
          href="/admin/formations/create"
          className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-white bg-primary-600 rounded-lg shadow-sm hover:bg-primary-700 active:scale-[0.97] transition-all duration-150"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2.2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
          </svg>
          Nouvelle formation
        </Link>
      </div>

      {/* Toast messages */}
      <AnimatePresence>
        {error && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="mb-4 flex items-center justify-between gap-3 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
          >
            {error}
            <button onClick={() => setError('')} className="shrink-0 text-red-400 hover:text-red-600 transition-colors">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
            </button>
          </motion.div>
        )}
        {successMessage && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="mb-4 flex items-center justify-between gap-3 rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-700"
          >
            {successMessage}
            <button onClick={() => setSuccessMessage('')} className="shrink-0 text-emerald-400 hover:text-emerald-600 transition-colors">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Table */}
      <div className="bg-white rounded-xl border border-slate-200/80 overflow-hidden">
        {isLoading ? (
          <div className="flex items-center justify-center py-16">
            <div className="animate-spin rounded-full h-8 w-8 border-2 border-primary-600 border-t-transparent" />
          </div>
        ) : formations.length === 0 ? (
          <div className="py-16 text-center text-sm text-slate-400">
            Aucune formation trouvée.{' '}
            <Link href="/admin/formations/create" className="text-primary-600 hover:underline font-medium">
              Créer une nouvelle formation
            </Link>
          </div>
        ) : (
          <table className="min-w-full">
            <thead>
              <tr className="border-b border-slate-100">
                <th className="px-6 py-3 text-left text-[11px] font-semibold text-slate-400 uppercase tracking-wider">Formation</th>
                <th className="px-6 py-3 text-left text-[11px] font-semibold text-slate-400 uppercase tracking-wider">Statut</th>
                <th className="px-6 py-3 text-left text-[11px] font-semibold text-slate-400 uppercase tracking-wider">Prix</th>
                <th className="px-6 py-3 text-left text-[11px] font-semibold text-slate-400 uppercase tracking-wider">Ordre</th>
                <th className="px-6 py-3 text-right text-[11px] font-semibold text-slate-400 uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              <AnimatePresence>
                {formations.map((formation) => (
                  <motion.tr
                    key={formation.id}
                    variants={rowVariants}
                    initial="initial"
                    animate="animate"
                    exit="exit"
                    layout
                    className={`group transition-colors duration-300 hover:bg-slate-50/60 ${highlightId === formation.id ? 'bg-emerald-50/50' : ''}`}
                  >
                    <td className="px-6 py-3.5">
                      <div className="flex items-center gap-3">
                        {formation.imageUrl && (
                          <img
                            src={resolveImageUrl(formation.imageUrl)}
                            alt={formation.title}
                            className="w-10 h-10 object-cover rounded-lg ring-1 ring-slate-200/60"
                          />
                        )}
                        <div className="min-w-0">
                          <p className="text-sm font-medium text-slate-900 truncate">{formation.title}</p>
                          <p className="text-[13px] text-slate-400 truncate max-w-xs">{formation.shortDescription}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-3.5 whitespace-nowrap">{statusBadge(formation.status)}</td>
                    <td className="px-6 py-3.5 whitespace-nowrap text-sm text-slate-700 tabular-nums">
                      {formation.price ? `${formation.price} ${formation.currency || 'TND'}` : <span className="text-slate-400">Gratuit</span>}
                    </td>
                    <td className="px-6 py-3.5 whitespace-nowrap text-sm text-slate-500 tabular-nums">{formation.order}</td>
                    <td className="px-6 py-3.5 whitespace-nowrap text-right">
                      <div className="flex items-center justify-end gap-1 opacity-60 group-hover:opacity-100 transition-opacity duration-150">
                        {formation.status !== 'PUBLISHED' && (
                          <button
                            onClick={() => handleStatusChange(formation.id, 'publish')}
                            className="p-1.5 rounded-md text-emerald-600 hover:bg-emerald-50 transition-colors"
                            title="Publier"
                          >
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" /></svg>
                          </button>
                        )}
                        {formation.status === 'PUBLISHED' && (
                          <button
                            onClick={() => handleStatusChange(formation.id, 'archive')}
                            className="p-1.5 rounded-md text-slate-500 hover:bg-slate-100 transition-colors"
                            title="Archiver"
                          >
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M5 8h14M5 8a2 2 0 110-4h14a2 2 0 110 4M5 8v10a2 2 0 002 2h10a2 2 0 002-2V8m-9 4h4" /></svg>
                          </button>
                        )}
                        <Link
                          href={`/admin/formations/${formation.id}/edit`}
                          className="p-1.5 rounded-md text-primary-600 hover:bg-primary-50 transition-colors"
                        >
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" /></svg>
                        </Link>
                        <button
                          onClick={() => handleDelete(formation.id)}
                          className="p-1.5 rounded-md text-red-500 hover:bg-red-50 transition-colors"
                        >
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
                        </button>
                      </div>
                    </td>
                  </motion.tr>
                ))}
              </AnimatePresence>
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
