'use client';

import { useEffect, useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import type { Easing } from 'framer-motion';
import { getContacts, deleteContact, markContactAsRead, markContactAsUnread } from '@/lib/api/admin';
import type { ContactResponseDto } from '@/lib/types/admin';
import { ApiError } from '@/lib/api/admin';

const EASE_OUT: Easing = 'easeOut';

const listItemVariants = {
  initial: { opacity: 0, x: -6 },
  animate: (i: number) => ({
    opacity: 1, x: 0,
    transition: { delay: i * 0.03, duration: 0.22, ease: EASE_OUT },
  }),
  exit: { opacity: 0, x: -10, transition: { duration: 0.15 } },
};

const detailVariants = {
  initial: { opacity: 0, y: 6 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.22, ease: EASE_OUT } },
  exit: { opacity: 0, y: 6, transition: { duration: 0.15 } },
};

export default function AdminContactsPage() {
  const [contacts, setContacts] = useState<ContactResponseDto[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');
  const [successMessage, setSuccessMessage] = useState('');
  const [selectedContact, setSelectedContact] = useState<ContactResponseDto | null>(null);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const limit = 10;

  const fetchContacts = useCallback(async () => {
    try {
      const response = await getContacts({ page, limit });
      setContacts(response.data);
      setTotal(response.total);
    } catch (err) {
      if (err instanceof ApiError) {
        setError(err.message);
      } else {
        setError('Erreur lors du chargement des contacts');
      }
    } finally {
      setIsLoading(false);
    }
  }, [page]);

  useEffect(() => { fetchContacts(); }, [fetchContacts]);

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
    if (!confirm('Êtes-vous sûr de vouloir supprimer ce message ?')) return;

    try {
      await deleteContact(id);
      setSuccessMessage('Message supprimé avec succès');
      if (selectedContact?.id === id) setSelectedContact(null);
      await fetchContacts();
    } catch (err) {
      if (err instanceof ApiError) {
        setError(err.message);
      } else {
        setError('Erreur lors de la suppression');
      }
    }
  };

  const handleToggleRead = async (contact: ContactResponseDto) => {
    try {
      if (contact.isRead) {
        await markContactAsUnread(contact.id);
      } else {
        await markContactAsRead(contact.id);
      }
      await fetchContacts();
      if (selectedContact?.id === contact.id) {
        setSelectedContact({ ...contact, isRead: !contact.isRead });
      }
    } catch (err) {
      if (err instanceof ApiError) {
        setError(err.message);
      } else {
        setError('Erreur lors de la mise à jour');
      }
    }
  };

  const openContact = async (contact: ContactResponseDto) => {
    setSelectedContact(contact);
    if (!contact.isRead) {
      try {
        await markContactAsRead(contact.id);
        await fetchContacts();
      } catch {
        // Silently fail
      }
    }
  };

  const totalPages = Math.ceil(total / limit);

  return (
    <div>
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-slate-900">Messages de contact</h1>
        <p className="mt-1 text-sm text-slate-500">{total} message{total > 1 ? 's' : ''} reçu{total > 1 ? 's' : ''}</p>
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

      <div className="flex gap-5">
        {/* Contacts List */}
        <div className="w-1/2 bg-white rounded-xl border border-slate-200/80 overflow-hidden">
          {isLoading ? (
            <div className="flex items-center justify-center py-16">
              <div className="animate-spin rounded-full h-8 w-8 border-2 border-primary-600 border-t-transparent" />
            </div>
          ) : contacts.length === 0 ? (
            <div className="py-16 text-center text-sm text-slate-400">
              Aucun message reçu
            </div>
          ) : (
            <>
              <ul className="divide-y divide-slate-50">
                <AnimatePresence>
                  {contacts.map((contact, i) => (
                    <motion.li
                      key={contact.id}
                      custom={i}
                      variants={listItemVariants}
                      initial="initial"
                      animate="animate"
                      exit="exit"
                      layout
                      className={`px-4 py-3.5 cursor-pointer transition-colors duration-150 ${
                        selectedContact?.id === contact.id
                          ? 'bg-primary-50/70 border-l-[3px] border-l-primary-500'
                          : 'border-l-[3px] border-l-transparent hover:bg-slate-50/60'
                      } ${!contact.isRead ? 'bg-blue-50/40' : ''}`}
                      onClick={() => openContact(contact)}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2">
                            {!contact.isRead && (
                              <span className="w-1.5 h-1.5 bg-primary-500 rounded-full shrink-0" />
                            )}
                            <p className={`text-sm truncate ${!contact.isRead ? 'font-semibold text-slate-900' : 'text-slate-700'}`}>
                              {contact.fullName}
                            </p>
                          </div>
                          <p className="text-[13px] text-slate-500 truncate mt-0.5">{contact.subject}</p>
                          <p className="text-[11px] text-slate-400 mt-1">
                            {new Date(contact.createdAt).toLocaleDateString('fr-FR', {
                              day: '2-digit',
                              month: 'short',
                              year: 'numeric',
                              hour: '2-digit',
                              minute: '2-digit',
                            })}
                          </p>
                        </div>
                        <div className="flex items-center gap-0.5 shrink-0">
                          <button
                            onClick={(e) => { e.stopPropagation(); handleToggleRead(contact); }}
                            className={`p-1.5 rounded-md transition-colors ${contact.isRead ? 'text-slate-400 hover:bg-slate-100' : 'text-primary-500 hover:bg-primary-50'}`}
                            title={contact.isRead ? 'Marquer comme non lu' : 'Marquer comme lu'}
                          >
                            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                              <path strokeLinecap="round" strokeLinejoin="round" d={contact.isRead ? 'M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z' : 'M3 19v-8.93a2 2 0 01.89-1.664l7-4.666a2 2 0 012.22 0l7 4.666A2 2 0 0121 10.07V19M3 19a2 2 0 002 2h14a2 2 0 002-2M3 19l6.75-4.5M21 19l-6.75-4.5M3 10l6.75 4.5M21 10l-6.75 4.5m0 0l-1.14.76a2 2 0 01-2.22 0l-1.14-.76'} />
                            </svg>
                          </button>
                          <button
                            onClick={(e) => { e.stopPropagation(); handleDelete(contact.id); }}
                            className="p-1.5 rounded-md text-red-400 hover:text-red-600 hover:bg-red-50 transition-colors"
                            title="Supprimer"
                          >
                            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                              <path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                            </svg>
                          </button>
                        </div>
                      </div>
                    </motion.li>
                  ))}
                </AnimatePresence>
              </ul>
              {/* Pagination */}
              {totalPages > 1 && (
                <div className="px-4 py-3 border-t border-slate-100 flex items-center justify-between">
                  <button
                    onClick={() => setPage((p) => Math.max(1, p - 1))}
                    disabled={page === 1}
                    className="px-3 py-1.5 text-[13px] font-medium text-slate-600 bg-slate-100 rounded-md hover:bg-slate-200 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
                  >
                    Précédent
                  </button>
                  <span className="text-[13px] text-slate-400 tabular-nums">
                    Page {page} sur {totalPages}
                  </span>
                  <button
                    onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                    disabled={page === totalPages}
                    className="px-3 py-1.5 text-[13px] font-medium text-slate-600 bg-slate-100 rounded-md hover:bg-slate-200 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
                  >
                    Suivant
                  </button>
                </div>
              )}
            </>
          )}
        </div>

        {/* Contact Detail */}
        <div className="w-1/2 bg-white rounded-xl border border-slate-200/80">
          <AnimatePresence mode="wait">
            {selectedContact ? (
              <motion.div
                key={selectedContact.id}
                variants={detailVariants}
                initial="initial"
                animate="animate"
                exit="exit"
                className="p-6"
              >
                <div className="flex items-start justify-between mb-5">
                  <div>
                    <h2 className="text-base font-semibold text-slate-900">{selectedContact.fullName}</h2>
                    <a href={`mailto:${selectedContact.email}`} className="text-sm text-primary-600 hover:underline">
                      {selectedContact.email}
                    </a>
                    {selectedContact.phone && (
                      <p className="text-sm text-slate-500 mt-0.5">
                        <a href={`tel:${selectedContact.phone}`} className="hover:underline">{selectedContact.phone}</a>
                      </p>
                    )}
                  </div>
                  <button
                    onClick={() => setSelectedContact(null)}
                    className="p-1.5 rounded-md text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition-colors"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                </div>

                <div className="border-t border-slate-100 pt-4">
                  <h3 className="text-sm font-medium text-slate-900 mb-2">{selectedContact.subject}</h3>
                  <p className="text-sm text-slate-600 whitespace-pre-wrap leading-relaxed">{selectedContact.message}</p>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between">
                  <p className="text-[11px] text-slate-400">
                    Reçu le {new Date(selectedContact.createdAt).toLocaleDateString('fr-FR', {
                      weekday: 'long',
                      day: 'numeric',
                      month: 'long',
                      year: 'numeric',
                      hour: '2-digit',
                      minute: '2-digit',
                    })}
                  </p>
                  <a
                    href={`mailto:${selectedContact.email}?subject=Re: ${selectedContact.subject}`}
                    className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-sm font-medium text-white bg-primary-600 rounded-lg shadow-sm hover:bg-primary-700 active:scale-[0.97] transition-all duration-150"
                  >
                    <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M3 10h10a8 8 0 018 8v2M3 10l6 6m-6-6l6-6" />
                    </svg>
                    Répondre
                  </a>
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="empty"
                variants={detailVariants}
                initial="initial"
                animate="animate"
                className="py-16 text-center"
              >
                <svg className="w-12 h-12 mx-auto text-slate-200 mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                <p className="text-sm text-slate-400">Sélectionnez un message pour le lire</p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
