'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, CheckCircle, AlertCircle, Loader2, User, Mail, Phone, MessageSquare, ChevronDown } from 'lucide-react';
import { submitContact } from '@/lib/api';
import { CreateContactDto } from '@/lib/types';

const inputBaseClasses = `
  w-full px-4 py-3.5
  bg-white border border-[#d1d5db] rounded-lg
  text-[#17171c] placeholder:text-[#6b7280]
  transition-all duration-200
  focus:outline-none focus:border-[#003c33] focus:ring-4 focus:ring-[#003c33]/10
  hover:border-[#6b7280]
`;

const labelClasses = "block text-sm font-semibold text-[#17171c] mb-2";

export function ContactForm() {
  const [formData, setFormData] = useState<CreateContactDto>({
    fullName: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');
  const [focusedField, setFocusedField] = useState<string | null>(null);
  const [formErrors, setFormErrors] = useState<Partial<Record<keyof CreateContactDto, string>>>({});

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const validateForm = () => {
    const errors: Partial<Record<keyof CreateContactDto, string>> = {};
    if (!formData.fullName.trim()) errors.fullName = 'Ce champ est requis';
    if (!formData.email.trim()) errors.email = 'Ce champ est requis';
    if (!formData.subject) errors.subject = 'Veuillez sélectionner un sujet';
    if (!formData.message.trim()) errors.message = 'Ce champ est requis';
    
    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;
    
    setIsSubmitting(true);
    setSubmitStatus('idle');
    setErrorMessage('');

    try {
      await submitContact(formData);
      setSubmitStatus('success');
      setFormData({
        fullName: '',
        email: '',
        phone: '',
        subject: '',
        message: '',
      });
    } catch (error) {
      setSubmitStatus('error');
      setErrorMessage(error instanceof Error ? error.message : 'Une erreur est survenue');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6" noValidate>
      {/* Status messages */}
      <AnimatePresence mode="wait">
        {submitStatus === 'success' && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="bg-[#edfce9] border border-[#003c33]/20 rounded-xl p-5"
          >
            <div className="flex items-start gap-4">
              <div className="flex-shrink-0 w-10 h-10 rounded-full bg-[#003c33]/10 flex items-center justify-center">
                <CheckCircle className="w-5 h-5 text-[#003c33]" />
              </div>
              <div>
                <p className="text-[#003c33] font-semibold">Message envoyé avec succès !</p>
                <p className="text-[#003c33]/80 text-sm mt-1">
                  Nous avons bien reçu votre message et nous vous répondrons dans les plus brefs délais.
                </p>
              </div>
            </div>
          </motion.div>
        )}

        {submitStatus === 'error' && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="bg-red-50 border border-red-200 rounded-xl p-5"
          >
            <div className="flex items-start gap-4">
              <div className="flex-shrink-0 w-10 h-10 rounded-full bg-red-100 flex items-center justify-center">
                <AlertCircle className="w-5 h-5 text-[#b30000]" />
              </div>
              <div>
                <p className="text-[#b30000] font-semibold">Erreur lors de l&apos;envoi</p>
                <p className="text-[#b30000]/80 text-sm mt-1">{errorMessage}</p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Two-column row */}
      <div className="grid sm:grid-cols-2 gap-5">
        {/* Name */}
        <div>
          <label htmlFor="fullName" className={labelClasses}>
            <span className="flex items-center gap-2">
              <User className="w-4 h-4 text-[#93939f]" />
              Nom complet <span className="text-[#b30000]">*</span>
            </span>
          </label>
          <input
            type="text"
            id="fullName"
            name="fullName"
            value={formData.fullName}
            onChange={handleChange}
            onFocus={() => setFocusedField('fullName')}
            onBlur={() => setFocusedField(null)}
            required
            className={`${inputBaseClasses} ${focusedField === 'fullName' ? 'border-[#003c33] ring-4 ring-[#003c33]/10' : ''} ${formErrors.fullName ? 'border-[#b30000]' : ''}`}
            placeholder="Votre nom complet"
          />
          {formErrors.fullName && <p className="text-sm text-[#b30000] mt-1">{formErrors.fullName}</p>}
        </div>

        {/* Email */}
        <div>
          <label htmlFor="email" className={labelClasses}>
            <span className="flex items-center gap-2">
              <Mail className="w-4 h-4 text-[#93939f]" />
              Email <span className="text-[#b30000]">*</span>
            </span>
          </label>
          <input
            type="email"
            id="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            onFocus={() => setFocusedField('email')}
            onBlur={() => setFocusedField(null)}
            required
            className={`${inputBaseClasses} ${focusedField === 'email' ? 'border-[#003c33] ring-4 ring-[#003c33]/10' : ''} ${formErrors.email ? 'border-[#b30000]' : ''}`}
            placeholder="votre@email.com"
          />
          {formErrors.email && <p className="text-sm text-[#b30000] mt-1">{formErrors.email}</p>}
        </div>
      </div>

      {/* Two-column row */}
      <div className="grid sm:grid-cols-2 gap-5">
        {/* Phone */}
        <div>
          <label htmlFor="phone" className={labelClasses}>
            <span className="flex items-center gap-2">
              <Phone className="w-4 h-4 text-[#93939f]" />
              Téléphone
            </span>
          </label>
          <input
            type="tel"
            id="phone"
            name="phone"
            value={formData.phone || ''}
            onChange={handleChange}
            onFocus={() => setFocusedField('phone')}
            onBlur={() => setFocusedField(null)}
            className={`${inputBaseClasses} ${focusedField === 'phone' ? 'border-[#003c33] ring-4 ring-[#003c33]/10' : ''}`}
            placeholder="+216 XX XXX XXX"
          />
        </div>

        {/* Subject */}
        <div>
          <label htmlFor="subject" className={labelClasses}>
            <span className="flex items-center gap-2">
              <MessageSquare className="w-4 h-4 text-[#93939f]" />
              Sujet <span className="text-[#b30000]">*</span>
            </span>
          </label>
          <div className="relative">
            <select
              id="subject"
              name="subject"
              value={formData.subject}
              onChange={handleChange}
              onFocus={() => setFocusedField('subject')}
              onBlur={() => setFocusedField(null)}
              required
              className={`${inputBaseClasses} appearance-none pr-10 ${focusedField === 'subject' ? 'border-[#003c33] ring-4 ring-[#003c33]/10' : ''} ${formErrors.subject ? 'border-[#b30000]' : ''}`}
            >
              <option value="">Sélectionnez un sujet</option>
              <option value="information">Demande d&apos;information</option>
              <option value="inscription">Inscription à une formation</option>
              <option value="devis">Demande de devis</option>
              <option value="partenariat">Partenariat</option>
              <option value="autre">Autre</option>
            </select>
            <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#93939f] pointer-events-none" />
          </div>
          {formErrors.subject && <p className="text-sm text-[#b30000] mt-1">{formErrors.subject}</p>}
        </div>
      </div>

      {/* Message */}
      <div>
        <label htmlFor="message" className={labelClasses}>
          <span className="flex items-center gap-2">
            <MessageSquare className="w-4 h-4 text-[#93939f]" />
            Message <span className="text-[#b30000]">*</span>
          </span>
        </label>
        <textarea
          id="message"
          name="message"
          value={formData.message}
          onChange={handleChange}
          onFocus={() => setFocusedField('message')}
          onBlur={() => setFocusedField(null)}
          required
          rows={5}
          className={`${inputBaseClasses} resize-none ${focusedField === 'message' ? 'border-[#003c33] ring-4 ring-[#003c33]/10' : ''} ${formErrors.message ? 'border-[#b30000]' : ''}`}
          placeholder="Décrivez votre demande en détail..."
        />
        {formErrors.message && <p className="text-sm text-[#b30000] mt-1">{formErrors.message}</p>}
      </div>

      {/* Submit button */}
      <motion.button
        type="submit"
        disabled={isSubmitting}
        whileHover={{ scale: isSubmitting ? 1 : 1.01 }}
        whileTap={{ scale: isSubmitting ? 1 : 0.98 }}
        className={`
          w-full flex items-center justify-center gap-3
          px-8 py-4 text-base font-semibold text-white
          rounded-full cursor-pointer transition-colors duration-200
          focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-[#4c6ee6] focus-visible:ring-offset-2
          ${isSubmitting
            ? 'bg-[#d1d5db] cursor-not-allowed'
            : 'bg-[#17171c] hover:bg-[#003c33]'
          }
        `}
      >
        {isSubmitting ? (
          <>
            <Loader2 className="w-5 h-5 animate-spin" />
            Envoi en cours...
          </>
        ) : (
          <>
            <Send className="w-5 h-5" />
            Envoyer le message
          </>
        )}
      </motion.button>

      {/* Privacy note */}
      <p className="text-center text-sm text-[#6b7280]">
        En soumettant ce formulaire, vous acceptez d&apos;être contacté par notre équipe.
      </p>
    </form>
  );
}
