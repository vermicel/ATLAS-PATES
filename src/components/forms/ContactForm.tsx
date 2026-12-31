import { useState, type FormEvent } from 'react';
import { CheckCircle2, Info, AlertCircle } from 'lucide-react';
import { siteConfig } from '../../config/site';
import { useLanguage } from '../../hooks/LanguageContext';

interface ContactFormProps {
  initialSubject?: string;
}

type SubmitState = 'idle' | 'submitting' | 'pending_backend' | 'success' | 'error';

export function ContactForm({ initialSubject = '' }: ContactFormProps) {
  const { t } = useLanguage();
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [subject, setSubject] = useState(initialSubject);
  const [message, setMessage] = useState('');
  const [honeypot, setHoneypot] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitState, setSubmitState] = useState<SubmitState>('idle');

  const validate = () => {
    const next: Record<string, string> = {};
    if (!fullName.trim()) next.fullName = t.forms.validation.required;
    if (!email.trim()) {
      next.email = t.forms.validation.required;
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      next.email = t.forms.validation.email;
    }
    if (!subject.trim()) next.subject = t.forms.validation.required;
    if (!message.trim()) {
      next.message = t.forms.validation.required;
    } else if (message.trim().length < 10) {
      next.message = t.forms.validation.minMessage;
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    if (honeypot.trim().length > 0) return; // Silent honeypot trap
    if (!validate()) return;

    const endpoint = siteConfig.formEndpoints.contact.trim();
    if (!endpoint) {
      // Honest handling: never pretend a message was sent when no backend is configured.
      setSubmitState('pending_backend');
      return;
    }

    setSubmitState('submitting');
    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({ fullName, email, phone, subject, message }),
      });
      if (!response.ok) throw new Error('Request failed');
      setSubmitState('success');
      setFullName('');
      setEmail('');
      setPhone('');
      setSubject('');
      setMessage('');
    } catch {
      setSubmitState('error');
    }
  };

  const inputClass = (field: string) =>
    `w-full bg-white border px-4 py-3 text-sm text-[#1F2420] placeholder:text-[#525B54]/60 focus:outline-none ${
      errors[field]
        ? 'border-[#8B2E2E] focus:border-[#8B2E2E]'
        : 'border-[#DDD6C7] focus:border-[#263E2B]'
    }`;

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-6">
      {!siteConfig.formEndpoints.contact.trim() ? (
        <div className="flex items-start gap-3 bg-[#EFEAE0] border border-[#DDD6C7] p-4 text-xs leading-relaxed text-[#525B54]">
          <Info className="h-4 w-4 text-[#6D541D] shrink-0 mt-0.5" aria-hidden="true" />
          <div>
            <p className="font-medium text-[#1F2420] mb-0.5">
              {t.forms.integrationNoticeTitle}
            </p>
            <p>{t.forms.integrationNoticeBody}</p>
          </div>
        </div>
      ) : null}

      {/* Honeypot spam protection field */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="contact-website">Website</label>
        <input
          id="contact-website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={honeypot}
          onChange={(e) => setHoneypot(e.target.value)}
        />
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        <div>
          <label
            htmlFor="contact-fullName"
            className="block text-sm font-medium text-[#1F2420] mb-2"
          >
            {t.forms.fullName} <span className="text-[#6D541D]">*</span>
          </label>
          <input
            id="contact-fullName"
            type="text"
            required
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            className={inputClass('fullName')}
          />
          {errors.fullName ? (
            <p className="mt-1.5 text-xs text-[#8B2E2E]">{errors.fullName}</p>
          ) : null}
        </div>

        <div>
          <label
            htmlFor="contact-email"
            className="block text-sm font-medium text-[#1F2420] mb-2"
          >
            {t.forms.email} <span className="text-[#6D541D]">*</span>
          </label>
          <input
            id="contact-email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className={inputClass('email')}
          />
          {errors.email ? (
            <p className="mt-1.5 text-xs text-[#8B2E2E]">{errors.email}</p>
          ) : null}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        <div>
          <label
            htmlFor="contact-phone"
            className="block text-sm font-medium text-[#1F2420] mb-2"
          >
            {t.forms.phone}
          </label>
          <input
            id="contact-phone"
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className={inputClass('phone')}
          />
        </div>

        <div>
          <label
            htmlFor="contact-subject"
            className="block text-sm font-medium text-[#1F2420] mb-2"
          >
            {t.forms.subject} <span className="text-[#6D541D]">*</span>
          </label>
          <input
            id="contact-subject"
            type="text"
            required
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            className={inputClass('subject')}
          />
          {errors.subject ? (
            <p className="mt-1.5 text-xs text-[#8B2E2E]">{errors.subject}</p>
          ) : null}
        </div>
      </div>

      <div>
        <label
          htmlFor="contact-message"
          className="block text-sm font-medium text-[#1F2420] mb-2"
        >
          {t.forms.message} <span className="text-[#6D541D]">*</span>
        </label>
        <textarea
          id="contact-message"
          rows={5}
          required
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          className={inputClass('message')}
        />
        {errors.message ? (
          <p className="mt-1.5 text-xs text-[#8B2E2E]">{errors.message}</p>
        ) : null}
      </div>

      {submitState === 'pending_backend' ? (
        <div
          role="status"
          className="flex items-start gap-3 bg-white border border-[#B59240] p-4 text-sm text-[#1F2420]"
        >
          <Info className="h-5 w-5 text-[#6D541D] shrink-0 mt-0.5" aria-hidden="true" />
          <div>
            <p className="font-medium">{t.forms.status.pendingBackendTitle}</p>
            <p className="mt-1 text-xs leading-relaxed text-[#525B54]">
              {t.forms.status.pendingBackendBody}
            </p>
          </div>
        </div>
      ) : null}

      {submitState === 'success' ? (
        <div
          role="status"
          className="flex items-start gap-3 bg-white border border-[#263E2B] p-4 text-sm text-[#1F2420]"
        >
          <CheckCircle2 className="h-5 w-5 text-[#263E2B] shrink-0 mt-0.5" aria-hidden="true" />
          <div>
            <p className="font-medium">{t.forms.status.successTitle}</p>
            <p className="mt-1 text-xs text-[#525B54]">{t.forms.status.successBody}</p>
          </div>
        </div>
      ) : null}

      {submitState === 'error' ? (
        <div
          role="alert"
          className="flex items-start gap-3 bg-white border border-[#8B2E2E] p-4 text-sm text-[#1F2420]"
        >
          <AlertCircle className="h-5 w-5 text-[#8B2E2E] shrink-0 mt-0.5" aria-hidden="true" />
          <div>
            <p className="font-medium">{t.forms.status.errorTitle}</p>
            <p className="mt-1 text-xs text-[#525B54]">{t.forms.status.errorBody}</p>
          </div>
        </div>
      ) : null}

      <button
        type="submit"
        disabled={submitState === 'submitting'}
        className="inline-flex items-center justify-center bg-[#263E2B] px-7 py-3.5 text-sm font-medium text-white transition-colors duration-150 hover:bg-[#1B2D1F] disabled:opacity-60 cursor-pointer"
      >
        {t.forms.submitContact}
      </button>
    </form>
  );
}
