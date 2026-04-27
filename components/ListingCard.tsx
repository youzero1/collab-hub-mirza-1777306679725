'use client';

import { Pencil, Trash2, Tag, Calendar, Mail, DollarSign } from 'lucide-react';
import { Listing } from '@/types';

const categoryColors: Record<string, string> = {
  'For Sale': 'bg-green-100 text-green-700',
  'Services': 'bg-purple-100 text-purple-700',
  'Housing': 'bg-blue-100 text-blue-700',
  'Jobs': 'bg-orange-100 text-orange-700',
  'Community': 'bg-pink-100 text-pink-700',
  'Other': 'bg-gray-100 text-gray-600',
};

function formatDate(iso: string): string {
  const d = new Date(iso);
  const now = new Date();
  const diffMs = now.getTime() - d.getTime();
  const diffHours = Math.floor(diffMs / (1000 * 60 * 60));
  if (diffHours < 1) return 'Just now';
  if (diffHours < 24) return `${diffHours}h ago`;
  const diffDays = Math.floor(diffHours / 24);
  if (diffDays < 7) return `${diffDays}d ago`;
  return d.toLocaleDateString();
}

export default function ListingCard({
  listing,
  onEdit,
  onDelete,
}: {
  listing: Listing;
  onEdit: (listing: Listing) => void;
  onDelete: (id: string) => void;
}) {
  const colorClass = categoryColors[listing.category] || categoryColors['Other'];

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-5 flex flex-col gap-3 hover:shadow-md transition-shadow">
      {/* Header */}
      <div className="flex items-start justify-between gap-2">
        <h2 className="font-semibold text-gray-800 text-base leading-tight line-clamp-2">
          {listing.title}
        </h2>
        <div className="flex gap-1 shrink-0">
          <button
            onClick={() => onEdit(listing)}
            className="p-1.5 rounded-lg text-gray-400 hover:text-brand-600 hover:bg-brand-50 transition-colors"
            title="Edit listing"
          >
            <Pencil size={15} />
          </button>
          <button
            onClick={() => onDelete(listing.id)}
            className="p-1.5 rounded-lg text-gray-400 hover:text-red-500 hover:bg-red-50 transition-colors"
            title="Delete listing"
          >
            <Trash2 size={15} />
          </button>
        </div>
      </div>

      {/* Description */}
      <p className="text-sm text-gray-600 line-clamp-3 leading-relaxed">
        {listing.description}
      </p>

      {/* Price */}
      {listing.price !== undefined && (
        <div className="flex items-center gap-1 text-brand-700 font-bold text-lg">
          <DollarSign size={16} className="text-brand-500" />
          {listing.price.toLocaleString()}
        </div>
      )}

      {/* Footer meta */}
      <div className="mt-auto pt-3 border-t border-gray-100 flex flex-wrap gap-3 items-center">
        <span className={`inline-flex items-center gap-1 text-xs font-medium px-2.5 py-1 rounded-full ${colorClass}`}>
          <Tag size={11} />
          {listing.category}
        </span>

        <span className="inline-flex items-center gap-1 text-xs text-gray-400">
          <Calendar size={11} />
          {formatDate(listing.createdAt)}
        </span>

        {listing.contact && (
          <a
            href={`mailto:${listing.contact}`}
            className="inline-flex items-center gap-1 text-xs text-brand-600 hover:underline ml-auto"
          >
            <Mail size={11} />
            Contact
          </a>
        )}
      </div>
    </div>
  );
}
