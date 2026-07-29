'use client';

import { useState, useRef, useCallback } from 'react';
import { adminUploadFile, resolveImageUrl, ApiError } from '@/lib/api/admin';
import type { UploadEntity } from '@/lib/api/admin';

interface ImageUploadProps {
  /** The entity type for the upload endpoint */
  entity: UploadEntity;
  /** Current image path (URL or /uploads/ path) */
  value: string;
  /** Called when the image path changes (after upload or URL input) */
  onChange: (path: string) => void;
  /** Label text */
  label?: string;
  /** Whether the field is required */
  required?: boolean;
  /** Disable the field */
  disabled?: boolean;
}

const ACCEPTED_TYPES = '.jpg,.jpeg,.png,.webp';
const MAX_SIZE_MB = 2;
const MAX_SIZE_BYTES = MAX_SIZE_MB * 1024 * 1024;

export default function ImageUpload({
  entity,
  value,
  onChange,
  label = 'Image',
  required = false,
  disabled = false,
}: ImageUploadProps) {
  const [isUploading, setIsUploading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [error, setError] = useState('');
  const [previewUrl, setPreviewUrl] = useState('');
  const [showUrlInput, setShowUrlInput] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  /** Resolve the current value for display */
  const displayUrl = previewUrl || resolveImageUrl(value);

  /**
   * Handle file selection
   */
  const handleFileSelect = useCallback(
    async (e: React.ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files?.[0];
      if (!file) return;

      setError('');

      // Client-side validation
      const validTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp'];
      if (!validTypes.includes(file.type)) {
        setError('Type de fichier invalide. Types autorisés : JPG, PNG, WEBP');
        return;
      }

      if (file.size > MAX_SIZE_BYTES) {
        setError(`Fichier trop volumineux (${(file.size / 1024 / 1024).toFixed(1)}MB). Maximum : ${MAX_SIZE_MB}MB`);
        return;
      }

      // Show local preview immediately
      const localPreview = URL.createObjectURL(file);
      setPreviewUrl(localPreview);

      // Upload
      setIsUploading(true);
      setProgress(0);

      try {
        const result = await adminUploadFile(entity, file, (percent) => {
          setProgress(percent);
        });

        // Success — update the value with the server path
        onChange(result.path);
        setPreviewUrl(''); // Clear local preview, use resolved URL
      } catch (err) {
        // Revert preview on failure
        setPreviewUrl('');
        if (err instanceof ApiError) {
          setError(err.message);
        } else {
          setError('Erreur lors du téléchargement');
        }
      } finally {
        setIsUploading(false);
        setProgress(0);
        // Reset file input so the same file can be re-selected
        if (fileInputRef.current) {
          fileInputRef.current.value = '';
        }
      }
    },
    [entity, onChange],
  );

  /**
   * Handle URL input change (fallback mode)
   */
  const handleUrlChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    onChange(e.target.value);
  };

  /**
   * Remove current image
   */
  const handleRemove = () => {
    onChange('');
    setPreviewUrl('');
    setError('');
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  return (
    <div className="space-y-2">
      {/* Label */}
      <div className="flex items-center justify-between">
        <label className="block text-sm font-medium text-gray-700">
          {label} {required && <span className="text-red-500">*</span>}
        </label>
        <button
          type="button"
          onClick={() => setShowUrlInput(!showUrlInput)}
          className="text-xs text-gray-500 hover:text-primary-600 transition-colors"
        >
          {showUrlInput ? 'Télécharger un fichier' : 'Saisir une URL'}
        </button>
      </div>

      {/* Error message */}
      {error && (
        <div className="p-2 bg-red-50 border border-red-200 rounded text-red-600 text-sm">
          {error}
        </div>
      )}

      {/* URL Input mode */}
      {showUrlInput ? (
        <div>
          <input
            type="url"
            value={value}
            onChange={handleUrlChange}
            disabled={disabled}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-primary-500 focus:border-primary-500"
            placeholder="https://..."
          />
        </div>
      ) : (
        <div>
          {/* Preview + Upload area */}
          {displayUrl ? (
            <div className="relative group">
              {/* Image preview */}
              <div className="relative w-full h-48 bg-gray-100 rounded-lg overflow-hidden border border-gray-200">
                <img
                  src={displayUrl}
                  alt="Aperçu"
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    (e.target as HTMLImageElement).style.display = 'none';
                  }}
                />

                {/* Upload progress overlay */}
                {isUploading && (
                  <div className="absolute inset-0 bg-black bg-opacity-50 flex flex-col items-center justify-center">
                    <div className="w-3/4 bg-gray-200 rounded-full h-2 mb-2">
                      <div
                        className="bg-primary-500 h-2 rounded-full transition-all duration-300"
                        style={{ width: `${progress}%` }}
                      />
                    </div>
                    <span className="text-white text-sm font-medium">{progress}%</span>
                  </div>
                )}
              </div>

              {/* Actions overlay */}
              {!isUploading && (
                <div className="absolute top-2 right-2 flex space-x-1 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    disabled={disabled}
                    className="p-1.5 bg-white rounded-md shadow hover:bg-gray-50 text-gray-600"
                    title="Changer l'image"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                  </button>
                  <button
                    type="button"
                    onClick={handleRemove}
                    disabled={disabled}
                    className="p-1.5 bg-white rounded-md shadow hover:bg-red-50 text-red-500"
                    title="Supprimer l'image"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                    </svg>
                  </button>
                </div>
              )}
            </div>
          ) : (
            /* Drop zone / file picker */
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              disabled={disabled || isUploading}
              className="w-full h-48 border-2 border-dashed border-gray-300 rounded-lg hover:border-primary-400 hover:bg-primary-50 transition-colors flex flex-col items-center justify-center text-gray-500 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isUploading ? (
                <>
                  <div className="w-1/2 bg-gray-200 rounded-full h-2 mb-2">
                    <div
                      className="bg-primary-500 h-2 rounded-full transition-all duration-300"
                      style={{ width: `${progress}%` }}
                    />
                  </div>
                  <span className="text-sm">Téléchargement... {progress}%</span>
                </>
              ) : (
                <>
                  <svg className="w-10 h-10 mb-2 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                  <span className="text-sm font-medium">Cliquez pour sélectionner une image</span>
                  <span className="text-xs mt-1">JPG, PNG, WEBP — max {MAX_SIZE_MB}MB</span>
                </>
              )}
            </button>
          )}

          {/* Hidden file input */}
          <input
            ref={fileInputRef}
            type="file"
            accept={ACCEPTED_TYPES}
            onChange={handleFileSelect}
            className="hidden"
            disabled={disabled || isUploading}
          />
        </div>
      )}

      {/* Small display of current path */}
      {value && !showUrlInput && (
        <p className="text-xs text-gray-400 truncate" title={value}>
          {value}
        </p>
      )}
    </div>
  );
}
