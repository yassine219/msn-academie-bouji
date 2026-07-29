'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { useAuth } from '@/lib/context/auth-context';
import { getFormations, getCategories, getContacts, getGalleryImages } from '@/lib/api/admin';
import type { FormationResponseDto, CategoryResponseDto, ContactListResponseDto, GalleryImageResponseDto } from '@/lib/types/admin';

interface DashboardStats {
  formations: number;
  categories: number;
  contacts: number;
  galleryImages: number;
  unreadContacts: number;
}

const cardAnim = {
  hidden: { opacity: 0, y: 10, scale: 0.97 },
  visible: (i: number) => ({
    opacity: 1, y: 0, scale: 1,
    transition: { delay: i * 0.07, duration: 0.28, ease: 'easeOut' as const },
  }),
};

export default function AdminDashboardPage() {
  const { user } = useAuth();
  const [stats, setStats] = useState<DashboardStats>({
    formations: 0,
    categories: 0,
    contacts: 0,
    galleryImages: 0,
    unreadContacts: 0,
  });
  const [isLoading, setIsLoading] = useState(true);
  const [recentContacts, setRecentContacts] = useState<ContactListResponseDto['data']>([]);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const [formations, categories, contactsResponse, galleryImages] = await Promise.all([
          getFormations().catch(() => [] as FormationResponseDto[]),
          getCategories().catch(() => [] as CategoryResponseDto[]),
          getContacts({ page: 1, limit: 5 }).catch(() => ({ data: [], total: 0 }) as ContactListResponseDto),
          getGalleryImages().catch(() => [] as GalleryImageResponseDto[]),
        ]);

        const unreadCount = contactsResponse.data.filter((c) => !c.isRead).length;

        setStats({
          formations: formations.length,
          categories: categories.length,
          contacts: contactsResponse.total,
          galleryImages: galleryImages.length,
          unreadContacts: unreadCount,
        });

        setRecentContacts(contactsResponse.data);
      } catch (error) {
        console.error('Failed to fetch stats:', error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchStats();
  }, []);

  const statCards = [
    {
      label: 'Formations',
      value: stats.formations,
      href: '/admin/formations',
      icon: 'M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253',
      accent: 'bg-primary-600',
      accentLight: 'bg-primary-50',
    },
    {
      label: 'Catégories',
      value: stats.categories,
      href: '/admin/categories',
      icon: 'M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z',
      accent: 'bg-emerald-600',
      accentLight: 'bg-emerald-50',
    },
    {
      label: 'Images Galerie',
      value: stats.galleryImages,
      href: '/admin/gallery',
      icon: 'M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z',
      accent: 'bg-violet-600',
      accentLight: 'bg-violet-50',
    },
    {
      label: 'Messages',
      value: stats.contacts,
      href: '/admin/contacts',
      icon: 'M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z',
      accent: 'bg-amber-600',
      accentLight: 'bg-amber-50',
      badge: stats.unreadContacts > 0 ? stats.unreadContacts : undefined,
    },
  ];

  return (
    <div>
      {/* Welcome Section */}
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-slate-900">
          Bienvenue, {user?.firstName}&nbsp;!
        </h1>
        <p className="mt-1 text-sm text-slate-500">
          Voici un aperçu de votre espace d&apos;administration.
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 mb-8">
        {statCards.map((stat, i) => (
          <motion.div
            key={stat.label}
            custom={i}
            variants={cardAnim}
            initial="hidden"
            animate="visible"
          >
            <Link
              href={stat.href}
              className="group relative block bg-white rounded-xl border border-slate-200/80 p-5 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md hover:shadow-slate-200/60"
            >
              <div className="flex items-center gap-4">
                <span className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-lg ${stat.accent} shadow-sm transition-transform duration-200 group-hover:scale-105`}>
                  <svg
                    className="w-5 h-5 text-white"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    strokeWidth={2}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d={stat.icon}
                    />
                  </svg>
                </span>
                <div>
                  <p className="text-[13px] font-medium text-slate-500">{stat.label}</p>
                  <p className="text-2xl font-bold text-slate-900 tabular-nums">
                    {isLoading ? (
                      <span className="inline-block h-7 w-10 animate-pulse rounded bg-slate-100" />
                    ) : stat.value}
                  </p>
                </div>
              </div>
              {stat.badge && (
                <span className="absolute top-3 right-3 flex h-5 min-w-5 items-center justify-center rounded-full bg-red-500 px-1.5 text-[11px] font-bold text-white tabular-nums">
                  {stat.badge}
                </span>
              )}
            </Link>
          </motion.div>
        ))}
      </div>

      {/* Recent Contacts */}
      <motion.div
        className="bg-white rounded-xl border border-slate-200/80 overflow-hidden"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3, duration: 0.28, ease: 'easeOut' }}
      >
        <div className="px-6 py-4 border-b border-slate-100">
          <div className="flex items-center justify-between">
            <h2 className="text-[15px] font-semibold text-slate-900">
              Messages récents
            </h2>
            <Link
              href="/admin/contacts"
              className="text-[13px] font-medium text-primary-600 hover:text-primary-700 transition-colors"
            >
              Voir tous →
            </Link>
          </div>
        </div>
        <div className="divide-y divide-slate-100">
          {isLoading ? (
            <div className="p-6 text-center text-sm text-slate-400">Chargement…</div>
          ) : recentContacts.length === 0 ? (
            <div className="p-6 text-center text-sm text-slate-400">Aucun message</div>
          ) : (
            recentContacts.map((contact) => (
              <div
                key={contact.id}
                className={`group px-6 py-3.5 transition-colors duration-150 hover:bg-slate-50 ${!contact.isRead ? 'bg-primary-50/40' : ''}`}
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <p className="text-sm font-medium text-slate-900 truncate">
                        {contact.fullName}
                      </p>
                      {!contact.isRead && (
                        <span className="shrink-0 h-1.5 w-1.5 rounded-full bg-primary-500" />
                      )}
                    </div>
                    <p className="text-sm text-slate-500 truncate">
                      {contact.subject}
                    </p>
                    <p className="mt-0.5 text-[13px] text-slate-400 line-clamp-1">
                      {contact.message}
                    </p>
                  </div>
                  <p className="shrink-0 text-[12px] text-slate-400 tabular-nums pt-0.5">
                    {new Date(contact.createdAt).toLocaleDateString('fr-FR')}
                  </p>
                </div>
              </div>
            ))
          )}
        </div>
      </motion.div>
    </div>
  );
}
