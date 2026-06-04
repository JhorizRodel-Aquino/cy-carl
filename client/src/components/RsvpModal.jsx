import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { useRsvp } from './RsvpContext.jsx';
import { event } from '../data/wedding.js';

const empty = { name: '', phone: '', email: '', attending: '' };

export default function RsvpModal() {
  const { isOpen, close } = useRsvp();
  const [form, setForm] = useState(empty);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // idle | sending | done | error

  // Close on Escape; lock background scroll while open.
  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e) => e.key === 'Escape' && close();
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [isOpen, close]);

  const reset = () => {
    setForm(empty);
    setErrors({});
    setStatus('idle');
  };

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = 'Please enter your name.';
    if (!form.phone.trim()) e.phone = 'Please enter your phone number.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim()))
      e.email = 'Please enter a valid email.';
    if (!form.attending) e.attending = 'Please let us know if you can attend.';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const submit = async (ev) => {
    ev.preventDefault();
    if (!validate()) return;
    setStatus('sending');
    try {
      const res = await fetch('/api/rsvp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) {
        setErrors(data.errors || {});
        setStatus('error');
        return;
      }
      setStatus('done');
    } catch {
      setStatus('error');
    }
  };

  const field = (name) => ({
    value: form[name],
    onChange: (e) => setForm((f) => ({ ...f, [name]: e.target.value })),
  });

  return (
    <AnimatePresence onExitComplete={reset}>
      {isOpen && (
        <motion.div
          className="fixed inset-0 z-[100] flex items-center justify-center p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <div
            className="absolute inset-0 bg-burgundy-dark/60 backdrop-blur-sm"
            onClick={close}
          />

          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="RSVP form"
            className="relative w-full max-w-md paper rounded-md shadow-lift p-6 sm:p-8 max-h-[90vh] overflow-y-auto"
            initial={{ scale: 0.85, y: 30, rotate: -1 }}
            animate={{ scale: 1, y: 0, rotate: 0 }}
            exit={{ scale: 0.9, y: 20, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 220, damping: 22 }}
          >
            <button
              type="button"
              onClick={close}
              aria-label="Close"
              className="absolute right-3 top-3 h-8 w-8 rounded-full text-ink/60 hover:text-burgundy hover:bg-sand/50"
            >
              ✕
            </button>

            {status === 'done' ? (
              <div className="text-center py-6">
                <p className="font-type text-xs uppercase tracking-[0.3em] text-olive-muted mb-3">
                  RSVP received
                </p>
                <h3 className="font-script text-5xl text-burgundy mb-3">Thank you!</h3>
                <p className="font-hand text-2xl text-sepia">
                  {form.attending === 'yes'
                    ? "We can't wait to celebrate with you. 🤍"
                    : "We'll miss you, but thank you for letting us know. 🤍"}
                </p>
                <button
                  type="button"
                  onClick={close}
                  className="mt-6 font-type text-sm uppercase tracking-widest bg-burgundy text-cream px-6 py-2 rounded-sm hover:bg-burgundy-dark"
                >
                  Close
                </button>
              </div>
            ) : (
              <form onSubmit={submit} noValidate>
                <div className="text-center mb-5">
                  <p className="font-type text-xs uppercase tracking-[0.3em] text-olive-muted mb-1">
                    Kindly respond
                  </p>
                  <h3 className="font-title text-3xl font-semibold text-burgundy">
                    Will you join us?
                  </h3>
                  <p className="font-body text-sm text-ink/70 mt-1">
                    Please reply on or before {event.rsvpDeadline}.
                  </p>
                </div>

                <Label text="Full Name" error={errors.name}>
                  <input
                    type="text"
                    {...field('name')}
                    className="rsvp-input"
                    placeholder="Juan Dela Cruz"
                  />
                </Label>

                <Label text="Phone Number" error={errors.phone}>
                  <input
                    type="tel"
                    {...field('phone')}
                    className="rsvp-input"
                    placeholder="0917 123 4567"
                  />
                </Label>

                <Label text="Email" error={errors.email}>
                  <input
                    type="email"
                    {...field('email')}
                    className="rsvp-input"
                    placeholder="you@email.com"
                  />
                </Label>

                <fieldset className="mt-4">
                  <legend className="font-type text-xs uppercase tracking-widest text-sepia mb-2">
                    Will you attend?
                  </legend>
                  <div className="grid grid-cols-2 gap-3">
                    {[
                      { v: 'yes', label: 'Joyfully accepts' },
                      { v: 'no', label: 'Regretfully declines' },
                    ].map((opt) => (
                      <label
                        key={opt.v}
                        className={`cursor-pointer text-center rounded-sm border-2 px-3 py-3 transition-colors ${
                          form.attending === opt.v
                            ? 'border-burgundy bg-burgundy text-cream'
                            : 'border-sepia/40 bg-cream/60 text-ink hover:border-burgundy'
                        }`}
                      >
                        <input
                          type="radio"
                          name="attending"
                          value={opt.v}
                          checked={form.attending === opt.v}
                          onChange={(e) => setForm((f) => ({ ...f, attending: e.target.value }))}
                          className="sr-only"
                        />
                        <span className="font-title text-lg font-semibold capitalize">
                          {opt.v}
                        </span>
                        <span className="block font-hand text-base opacity-90">{opt.label}</span>
                      </label>
                    ))}
                  </div>
                  {errors.attending && <ErrorText>{errors.attending}</ErrorText>}
                </fieldset>

                {status === 'error' && (
                  <p className="mt-4 text-center font-body text-sm text-burgundy">
                    Something went wrong sending your RSVP. Please try again.
                  </p>
                )}

                <button
                  type="submit"
                  disabled={status === 'sending'}
                  className="mt-6 w-full font-type text-sm uppercase tracking-[0.2em] bg-burgundy text-cream py-3 rounded-sm hover:bg-burgundy-dark disabled:opacity-60 transition-colors"
                >
                  {status === 'sending' ? 'Sending…' : 'Send RSVP'}
                </button>
              </form>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function Label({ text, error, children }) {
  return (
    <label className="block mt-4">
      <span className="font-type text-xs uppercase tracking-widest text-sepia">{text}</span>
      {children}
      {error && <ErrorText>{error}</ErrorText>}
    </label>
  );
}

function ErrorText({ children }) {
  return <span className="block font-body text-sm text-burgundy mt-1">{children}</span>;
}
