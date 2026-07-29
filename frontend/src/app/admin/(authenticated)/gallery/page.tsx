'use client';

import { useEffect, useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import type { Easing } from 'framer-motion';
import { getGalleryImages, deleteGalleryImage, toggleGalleryImageActive, createGalleryImage, updateGalleryImage, resolveImageUrl } from '@/lib/api/admin';
import type { GalleryImageResponseDto, CreateGalleryImageDto, UpdateGalleryImageDto } from '@/lib/types/admin';
import { ApiError } from '@/lib/api/admin';
import ImageUpload from '@/components/admin/ImageUpload';

const EASE_OUT: Easing = 'easeOut';

const cardVariants = {
  initial: { opacity: 0, y: 12, scale: 0.96 },
  animate: (i: number) => ({
    opacity: 1, y: 0, scale: 1,
    transition: { delay: i * 0.04, duration: 0.26, ease: EASE_OUT },
  }),
  exit: { opacity: 0, scale: 0.94, transition: { duration: 0.18 } },
};

const overlayVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.2 } },
  exit: { opacity: 0, transition: { duration: 0.15 } },
} as const;

const modalVariants = {
  hidden: { opacity: 0, scale: 0.96, y: 10 },
  visible: { opacity: 1, scale: 1, y: 0, transition: { duration: 0.22, ease: EASE_OUT } },
  exit: { opacity: 0, scale: 0.96, y: 10, transition: { duration: 0.15 } },
};

export default function AdminGalleryPage() {
  const [images, setImages] = useState<GalleryImageResponseDto[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');
  const [successMessage, setSuccessMessage] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [editingImage, setEditingImage] = useState<GalleryImageResponseDto | null>(null);

  const [formData, setFormData] = useState({
    title: '',
    imageUrl: '',
    altText: '',
    order: '0',
    isActive: true,
  });

  const fetchImages = useCallback(async () => {
    try {
      const data = await getGalleryImages();
      setImages(data);
    } catch (err) {
      if (err instanceof ApiError) {
        setError(err.message);
      } else {
        setError('Erreur lors du chargement des images');
      }
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => { fetchImages(); }, [fetchImages]);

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
    if (!confirm('Êtes-vous sûr de vouloir supprimer cette image ?')) return;

    try {
      await deleteGalleryImage(id);
      setSuccessMessage('Image supprimée avec succès');
      await fetchImages();
    } catch (err) {
      if (err instanceof ApiError) {
        setError(err.message);
      } else {
        setError('Erreur lors de la suppression');
      }
    }
  };

  const handleToggleActive = async (id: string) => {
    try {
      await toggleGalleryImageActive(id);
      await fetchImages();
    } catch (err) {
      if (err instanceof ApiError) {
        setError(err.message);
      } else {
        setError('Erreur lors du changement de statut');
      }
    }
  };

  const openModal = (image?: GalleryImageResponseDto) => {
    if (image) {
      setEditingImage(image);
      setFormData({
        title: image.title || '',
        imageUrl: image.imageUrl,
        altText: image.altText || '',
        order: image.order?.toString() || '0',
        isActive: image.isActive,
      });
    } else {
      setEditingImage(null);
      setFormData({ title: '', imageUrl: '', altText: '', order: '0', isActive: true });
    }
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    setEditingImage(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    try {
      if (editingImage) {
        const data: UpdateGalleryImageDto = {
          title: formData.title || undefined,
          imageUrl: formData.imageUrl,
          altText: formData.altText || undefined,
          order: formData.order ? parseInt(formData.order, 10) : undefined,
          isActive: formData.isActive,
        };
        await updateGalleryImage(editingImage.id, data);
        setSuccessMessage('Image mise à jour avec succès');
      } else {
        const data: CreateGalleryImageDto = {
          title: formData.title || undefined,
          imageUrl: formData.imageUrl,
          altText: formData.altText,
          order: formData.order ? parseInt(formData.order, 10) : undefined,
        };
        await createGalleryImage(data);
        setSuccessMessage('Image ajoutée avec succès');
      }
      closeModal();
      await fetchImages();
    } catch (err) {
      if (err instanceof ApiError) {
        setError(err.message);
      } else {
        setError('Une erreur est survenue');
      }
    }
  };

  return (
    <div>
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Galerie</h1>
          <p className="mt-1 text-sm text-slate-500">Gérez les images de la galerie</p>
        </div>
        <button
          onClick={() => openModal()}
          className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-white bg-primary-600 rounded-lg shadow-sm hover:bg-primary-700 active:scale-[0.97] transition-all duration-150"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2.2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
          </svg>
          Nouvelle image
        </button>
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

      {/* Gallery Grid */}
      {isLoading ? (
        <div className="flex items-center justify-center py-16">
          <div className="animate-spin rounded-full h-8 w-8 border-2 border-primary-600 border-t-transparent" />
        </div>
      ) : images.length === 0 ? (
        <div className="bg-white rounded-xl border border-slate-200/80 py-16 text-center text-sm text-slate-400">
          Aucune image trouvée.{' '}
          <button onClick={() => openModal()} className="text-primary-600 hover:underline font-medium">
            Ajouter une nouvelle image
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
          <AnimatePresence>
            {images.map((image, i) => (
              <motion.div
                key={image.id}
                custom={i}
                variants={cardVariants}
                initial="initial"
                animate="animate"
                exit="exit"
                layout
                className={`group bg-white rounded-xl border border-slate-200/80 overflow-hidden transition-shadow hover:shadow-md ${!image.isActive ? 'opacity-50' : ''}`}
              >
                <div className="relative aspect-square">
                  <img
                    src={resolveImageUrl(image.imageUrl)}
                    alt={image.altText || image.title || 'Image de galerie'}
                    className="w-full h-full object-cover"
                  />
                  {!image.isActive && (
                    <div className="absolute inset-0 bg-slate-900/50 flex items-center justify-center">
                      <span className="text-[11px] font-semibold text-white/90 uppercase tracking-wide">Inactif</span>
                    </div>
                  )}
                </div>
                <div className="px-3.5 py-3">
                  {image.title && (
                    <h3 className="text-sm font-medium text-slate-900 truncate">{image.title}</h3>
                  )}
                  <div className="flex items-center justify-between mt-3">
                    <span className="text-[11px] text-slate-400 tabular-nums">Ordre: {image.order}</span>
                    <div className="flex items-center gap-0.5 opacity-50 group-hover:opacity-100 transition-opacity duration-150">
                      <button
                        onClick={() => handleToggleActive(image.id)}
                        className={`p-1.5 rounded-md transition-colors ${image.isActive ? 'text-emerald-600 hover:bg-emerald-50' : 'text-slate-400 hover:bg-slate-100'}`}
                        title={image.isActive ? 'Désactiver' : 'Activer'}
                      >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                          <path strokeLinecap="round" strokeLinejoin="round" d={image.isActive ? 'M15 12a3 3 0 11-6 0 3 3 0 016 0z M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z' : 'M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21'} />
                        </svg>
                      </button>
                      <button
                        onClick={() => openModal(image)}
                        className="p-1.5 rounded-md text-primary-600 hover:bg-primary-50 transition-colors"
                      >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" /></svg>
                      </button>
                      <button
                        onClick={() => handleDelete(image.id)}
                        className="p-1.5 rounded-md text-red-500 hover:bg-red-50 transition-colors"
                      >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
                      </button>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      )}

      {/* Modal */}
      <AnimatePresence>
        {showModal && (
          <motion.div
            variants={overlayVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="fixed inset-0 bg-black/40 backdrop-blur-[2px] flex items-center justify-center z-50 p-4"
            onClick={(e) => { if (e.target === e.currentTarget) closeModal(); }}
          >
            <motion.div
              variants={modalVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              className="bg-white rounded-xl shadow-xl w-full max-w-md"
            >
              <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100">
                <h2 className="text-base font-semibold text-slate-900">
                  {editingImage ? 'Modifier l\'image' : 'Nouvelle image'}
                </h2>
                <button onClick={closeModal} className="p-1.5 rounded-md text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition-colors">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
              <form onSubmit={handleSubmit} className="p-6 space-y-4">
                <div>
                  <ImageUpload
                    entity="galerie"
                    value={formData.imageUrl}
                    onChange={(path) => setFormData((prev) => ({ ...prev, imageUrl: path }))}
                    label="Image"
                    required={!editingImage}
                  />
                </div>
                <div>
                  <label htmlFor="title" className="block text-sm font-medium text-slate-700 mb-1.5">
                    Titre
                  </label>
                  <input
                    type="text"
                    id="title"
                    value={formData.title}
                    onChange={(e) => setFormData((prev) => ({ ...prev, title: e.target.value }))}
                    className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg focus:ring-2 focus:ring-primary-500/30 focus:border-primary-500 outline-none transition-colors"
                  />
                </div>
                <div>
                  <label htmlFor="altText" className="block text-sm font-medium text-slate-700 mb-1.5">
                    Texte alternatif
                  </label>
                  <input
                    type="text"
                    id="altText"
                    value={formData.altText}
                    onChange={(e) => setFormData((prev) => ({ ...prev, altText: e.target.value }))}
                    className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg focus:ring-2 focus:ring-primary-500/30 focus:border-primary-500 outline-none transition-colors"
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="order" className="block text-sm font-medium text-slate-700 mb-1.5">
                      Ordre
                    </label>
                    <input
                      type="number"
                      id="order"
                      value={formData.order}
                      onChange={(e) => setFormData((prev) => ({ ...prev, order: e.target.value }))}
                      min="0"
                      className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg focus:ring-2 focus:ring-primary-500/30 focus:border-primary-500 outline-none transition-colors tabular-nums"
                    />
                  </div>
                  <div className="flex items-center">
                    <label className="flex items-center cursor-pointer mt-6 gap-2">
                      <input
                        type="checkbox"
                        checked={formData.isActive}
                        onChange={(e) => setFormData((prev) => ({ ...prev, isActive: e.target.checked }))}
                        className="w-4 h-4 text-primary-600 border-slate-300 rounded focus:ring-primary-500"
                      />
                      <span className="text-sm text-slate-700">Actif</span>
                    </label>
                  </div>
                </div>
                <div className="flex justify-end gap-2.5 pt-4">
                  <button
                    type="button"
                    onClick={closeModal}
                    className="px-4 py-2 text-sm font-medium text-slate-600 bg-slate-100 rounded-lg hover:bg-slate-200 active:scale-[0.97] transition-all duration-150"
                  >
                    Annuler
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-2 text-sm font-medium text-white bg-primary-600 rounded-lg shadow-sm hover:bg-primary-700 active:scale-[0.97] transition-all duration-150"
                  >
                    {editingImage ? 'Mettre à jour' : 'Ajouter'}
                  </button>
                </div>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
