'use client';

import { useId, useState } from 'react';
import { twMerge } from 'tailwind-merge';
import { reportConversion } from '@/utils';
import { getLeadSource } from '@/utils/leadSource.utils';
import {
  pillBaseClassName,
  pillVariantClassNames,
} from '@/styles/buttonVariants';

const fieldClassName =
  'w-full min-h-12 rounded-card border border-line bg-white px-4 py-3 text-base text-ink placeholder:text-ink-muted transition focus:border-primary-950 focus:outline-none focus:ring-2 focus:ring-primary-950/15';

const labelClassName = 'mb-1.5 block text-sm font-semibold text-ink-soft';

export const travelWhenOptions = [
  'עוד 3 חודשים ופחות',
  'עוד 3–6 חודשים',
  'עוד יותר מחצי שנה',
  'עוד לא יודעים',
];

export const tripLengthOptions = [
  'עד 10 ימים',
  '10–14 ימים',
  '15–21 ימים',
  'יותר מ־3 שבועות',
];

export const passengersOptions = [
  ...Array.from({ length: 10 }, (_, i) => String(i + 1)),
  '11 ומעלה',
];

const emptyForm = {
  name: '',
  email: '',
  tel: '',
  travelWhen: '',
  tripLength: '',
  passengers: '',
  message: '',
};

interface ContactFormProps {
  title?: string;
  subtitle?: string;
  className?: string;
}

export const ContactForm = ({
  title = 'השארת פרטים',
  subtitle,
  className,
}: ContactFormProps): JSX.Element => {
  const fieldId = useId();
  const [formData, setFormData] = useState(emptyForm);
  const [loading, setLoading] = useState(false);
  const [response, setResponse] = useState<{
    success: boolean;
    message: string;
  } | null>(null);

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setResponse(null);

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...formData, source: getLeadSource() }),
      });

      const data = await res.json();
      setResponse({
        success: data.success,
        message: data.message || data.error,
      });

      if (data.success) {
        setFormData(emptyForm);
        // Fire unconditionally — Consent Mode v2 handles the denied case by
        // sending cookieless pings, so gating this call drops most conversions.
        reportConversion(
          process.env.NEXT_PUBLIC_GOOGLE_ADS_LEAD_FORM_CONVERSION_LABEL as string
        );
      }
      // eslint-disable-next-line @typescript-eslint/no-unused-vars
    } catch (error) {
      setResponse({
        success: false,
        message: 'Something went wrong. Please try again.',
      });
    }

    setLoading(false);
  };

  const id = (name: string): string => `${fieldId}-${name}`;

  return (
    <form
      onSubmit={handleSubmit}
      className={twMerge(
        'ds-card mx-auto w-full max-w-md space-y-3.5 p-5 text-ink shadow-lift tb:p-8',
        className
      )}
    >
      <div className="mb-1">
        <h2 className="text-xl font-extrabold text-ink tb:text-2xl">{title}</h2>
        {subtitle && (
          <p className="mt-1 text-sm leading-relaxed text-ink-muted">
            {subtitle}
          </p>
        )}
      </div>

      <div>
        <label htmlFor={id('name')} className={labelClassName}>
          שם מלא
        </label>
        <input
          id={id('name')}
          type="text"
          name="name"
          autoComplete="name"
          value={formData.name}
          onChange={handleChange}
          required
          className={fieldClassName}
        />
      </div>

      <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
        <div>
          <label htmlFor={id('tel')} className={labelClassName}>
            טלפון
          </label>
          <input
            id={id('tel')}
            type="tel"
            name="tel"
            autoComplete="tel"
            dir="ltr"
            value={formData.tel}
            onChange={handleChange}
            required
            className={twMerge(fieldClassName, 'text-right')}
          />
        </div>
        <div>
          <label htmlFor={id('email')} className={labelClassName}>
            אימייל
          </label>
          <input
            id={id('email')}
            type="email"
            name="email"
            autoComplete="email"
            dir="ltr"
            placeholder="example@example.com"
            value={formData.email}
            onChange={handleChange}
            required
            className={twMerge(fieldClassName, 'text-right')}
          />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3.5">
        <div>
          <label htmlFor={id('travelWhen')} className={labelClassName}>
            מתי טסים?
          </label>
          <select
            id={id('travelWhen')}
            name="travelWhen"
            value={formData.travelWhen}
            onChange={handleChange}
            className={fieldClassName}
          >
            <option value="">בחרו</option>
            {travelWhenOptions.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor={id('tripLength')} className={labelClassName}>
            כמה ימים?
          </label>
          <select
            id={id('tripLength')}
            name="tripLength"
            value={formData.tripLength}
            onChange={handleChange}
            className={fieldClassName}
          >
            <option value="">בחרו</option>
            {tripLengthOptions.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label htmlFor={id('passengers')} className={labelClassName}>
          מספר נוסעים
        </label>
        <select
          id={id('passengers')}
          name="passengers"
          value={formData.passengers}
          onChange={handleChange}
          required
          className={fieldClassName}
        >
          <option value="" disabled>
            בחרו
          </option>
          {passengersOptions.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label htmlFor={id('message')} className={labelClassName}>
          משהו שחשוב לכם לספר? (לא חובה)
        </label>
        <textarea
          id={id('message')}
          name="message"
          value={formData.message}
          onChange={handleChange}
          className={twMerge(fieldClassName, 'min-h-24 resize-y')}
          rows={3}
        />
      </div>

      <button
        type="submit"
        disabled={loading}
        className={twMerge(
          pillBaseClassName,
          pillVariantClassNames.primary,
          'mt-1 min-h-12 w-full text-base disabled:cursor-wait disabled:opacity-60'
        )}
      >
        {loading ? 'שולח...' : 'שליחת פנייה'}
      </button>

      {response && (
        <p
          role="status"
          className={`text-center text-sm ${response.success ? 'text-emerald-700' : 'text-red-700'}`}
        >
          {response.message}
        </p>
      )}
    </form>
  );
};
