'use client';
import { useEffect, useState } from 'react';
import { CONTACT, upcoming, BUILD_DATE } from '@/data';
import { IconWhatsapp } from './Icons';

// Frontend-only enquiry: composes an email or a WhatsApp message with the visitor's details.
export default function EnquiryForm() {
  const [today, setToday] = useState(BUILD_DATE);
  const [f, setF] = useState({ name: '', email: '', training: 'general', message: '' });
  const [err, setErr] = useState({});
  const [note, setNote] = useState('');
  useEffect(() => {
    setToday(new Date().toISOString().slice(0, 10));
    const t = new URLSearchParams(window.location.search).get('training');
    if (t) setF((s) => ({ ...s, training: t }));
  }, []);
  const list = upcoming(today);
  const chosen = list.find((p) => p.slug === f.training);
  const topic = chosen ? `${chosen.title} (${chosen.range}, ${chosen.venueName})` : 'General question';
  const set = (k) => (e) => { setF((s) => ({ ...s, [k]: e.target.value })); setErr((x) => ({ ...x, [k]: undefined })); };

  const validate = () => {
    const e = {};
    if (!f.name.trim()) e.name = 'Please enter your name.';
    if (!/^\S+@\S+\.\S+$/.test(f.email)) e.email = 'Please enter a valid email address, like name@example.com.';
    if (!f.message.trim()) e.message = 'Please write a short message so we know how to help.';
    setErr(e);
    if (Object.keys(e).length) document.getElementById(`f-${Object.keys(e)[0]}`)?.focus();
    return !Object.keys(e).length;
  };
  const body = () => `Hello Yin Yoga Therapy team,\n\nTraining: ${topic}\n\n${f.message}\n\n${f.name}\n${f.email}`;
  const onEmail = (e) => {
    e.preventDefault();
    if (!validate()) return;
    window.location.href = `mailto:${CONTACT.email}?subject=${encodeURIComponent(`Enquiry: ${topic}`)}&body=${encodeURIComponent(body())}`;
    setNote('Your email app has opened with the message ready to send.');
  };
  const onWhatsapp = () => {
    if (!validate()) return;
    window.open(`${CONTACT.whatsappLink}?text=${encodeURIComponent(body())}`, '_blank', 'noopener');
    setNote('WhatsApp has opened in a new tab with your message ready to send.');
  };

  return (
    <form className="form" onSubmit={onEmail} noValidate>
      <div className="form-row">
        <label htmlFor="f-name">Your name</label>
        <input id="f-name" name="name" autoComplete="name" value={f.name} onChange={set('name')} aria-invalid={!!err.name} aria-describedby={err.name ? 'e-name' : undefined} />
        {err.name && <p id="e-name" className="form-err">{err.name}</p>}
      </div>
      <div className="form-row">
        <label htmlFor="f-email">Email address</label>
        <input id="f-email" name="email" type="email" autoComplete="email" inputMode="email" spellCheck={false} value={f.email} onChange={set('email')} aria-invalid={!!err.email} aria-describedby={err.email ? 'e-email' : undefined} />
        {err.email && <p id="e-email" className="form-err">{err.email}</p>}
      </div>
      <div className="form-row form-wide">
        <label htmlFor="f-training">Training you are interested in</label>
        <select id="f-training" name="training" value={f.training} onChange={set('training')}>
          <option value="general">General question</option>
          {list.map((p) => <option key={p.slug} value={p.slug}>{p.title} ({p.venueName})</option>)}
        </select>
      </div>
      <div className="form-row form-wide">
        <label htmlFor="f-message">Your message</label>
        <textarea id="f-message" name="message" rows={5} value={f.message} onChange={set('message')} aria-invalid={!!err.message} aria-describedby={err.message ? 'e-message' : undefined} />
        {err.message && <p id="e-message" className="form-err">{err.message}</p>}
      </div>
      <div className="form-actions form-wide">
        <button type="submit" className="btn btn-maroon">Send by email</button>
        <button type="button" className="btn btn-ghost" onClick={onWhatsapp}><IconWhatsapp /> Send on WhatsApp</button>
      </div>
      <p className="form-note form-wide" aria-live="polite">{note}</p>
    </form>
  );
}
