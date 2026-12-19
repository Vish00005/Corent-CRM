import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X,
  Loader2,
  CheckCircle2,
  Calendar,
  Phone,
  Sparkles,
  BookOpen,
  Check,
  Send,
  MessageSquare,
  ExternalLink,
  Mic,
  Square,
  Trash2,
  Plus,
} from 'lucide-react';
import {
  SERVICE_DOMAINS,
  LEAD_SOURCES,
  ROUTING_RULES,
  TIME_SLOTS,
  QUICK_GUIDES,
} from '../data/mockCrmData';
import { EASE_OUT, EASE_IN_OUT, DURATION_VIEW } from './motion/MotionPrimitives';

function ModalShell({ open, onClose, title, subtitle, maxWidth = 'max-w-xl', children }) {
  useEffect(() => {
    if (!open) return;
    const onEsc = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onEsc);
    return () => window.removeEventListener('keydown', onEsc);
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18, ease: EASE_OUT }}
            onClick={onClose}
            className="fixed inset-0 bg-black/45 backdrop-blur-[2px]"
          />

          <motion.div
            role="dialog"
            aria-modal="true"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: DURATION_VIEW, ease: EASE_OUT }}
            style={{
              backgroundColor: 'var(--bg-surface)',
              borderColor: 'var(--border-hairline)',
              borderRadius: 'var(--radius-modal)',
              padding: 'var(--pad-modal)',
              boxShadow: 'var(--shadow-lg)',
              willChange: 'transform, opacity',
            }}
            className={`relative z-10 max-h-[90vh] w-full overflow-y-auto border ${maxWidth}`}
          >
            {/* Inner container uses --radius-modal-inner = outer (20px) - padding (12px) = 8px */}
            <div
              style={{
                borderRadius: 'var(--radius-modal-inner)',
                backgroundColor: 'var(--bg-surface)',
              }}
              className="p-3"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h2 className="text-base font-semibold" style={{ color: 'var(--text-primary)' }}>
                    {title}
                  </h2>
                  {subtitle && (
                    <p className="mt-0.5 text-[12px]" style={{ color: 'var(--text-secondary)' }}>
                      {subtitle}
                    </p>
                  )}
                </div>
                <button
                  type="button"
                  onClick={onClose}
                  className="tap-target btn-press btn-ghost flex h-8 w-8 items-center justify-center rounded-lg"
                  style={{ color: 'var(--text-muted)' }}
                  aria-label="Close modal"
                >
                  <X className="h-4 w-4" strokeWidth={1.75} />
                </button>
              </div>

              <div className="mt-4">{children}</div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

const inputStyle = {
  backgroundColor: 'var(--bg-subtle)',
  borderColor: 'var(--border-hairline)',
  color: 'var(--text-primary)',
  borderRadius: 'var(--radius-modal-inner)',
};

// ─── 1. New Lead Modal (all 10 CRM fields) ───────────────────────────────────
export function NewLeadModal({ open, onClose, defaultStage = 'cold', onCreate }) {
  const [name, setName] = useState('');
  const [company, setCompany] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [source, setSource] = useState('Cold Call');
  const [service, setService] = useState('AI / Website Development');
  const [stage, setStage] = useState(defaultStage);
  const [value, setValue] = useState('');
  const [nextFollowUp, setNextFollowUp] = useState('2026-12-18T12:30');
  const [note, setNote] = useState('');
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    setStage(defaultStage);
  }, [defaultStage]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim()) return;
    setSubmitting(true);
    setTimeout(() => {
      const formattedFollowUp = nextFollowUp
        ? new Date(nextFollowUp).toLocaleString('en-IN', {
            day: '2-digit',
            month: 'short',
            hour: '2-digit',
            minute: '2-digit',
          })
        : 'Tomorrow, 11:00 AM';

      onCreate({
        id: `LD-${Math.floor(1050 + Math.random() * 900)}`,
        name: name.trim(),
        company: company.trim() || 'Independent Client',
        phone: phone.trim(),
        email: email.trim(),
        source,
        service,
        stage,
        status: 'New',
        followUp: formattedFollowUp,
        isDue: false,
        value: Number(value) || 0,
        note: note.trim() || 'Initial lead added.',
      });
      setSubmitting(false);
      setName('');
      setCompany('');
      setPhone('');
      setEmail('');
      setValue('');
      setNote('');
      onClose();
    }, 420);
  };

  return (
    <ModalShell
      open={open}
      onClose={onClose}
      title="New Lead"
      subtitle="Add a prospect directly to your active pipeline."
      maxWidth="max-w-2xl"
    >
      <form onSubmit={handleSubmit} className="space-y-3.5">
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div>
            <label className="mb-1 block text-[12px] font-medium" style={{ color: 'var(--text-secondary)' }}>
              Full Name *
            </label>
            <input
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Rohan Sharma"
              className="w-full border px-3 py-2 text-[13px] outline-none"
              style={inputStyle}
            />
          </div>
          <div>
            <label className="mb-1 block text-[12px] font-medium" style={{ color: 'var(--text-secondary)' }}>
              Company
            </label>
            <input
              value={company}
              onChange={(e) => setCompany(e.target.value)}
              placeholder="e.g. Vertex Tech Pvt Ltd"
              className="w-full border px-3 py-2 text-[13px] outline-none"
              style={inputStyle}
            />
          </div>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div>
            <label className="mb-1 block text-[12px] font-medium" style={{ color: 'var(--text-secondary)' }}>
              Phone *
            </label>
            <input
              required
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="+91 98000 11223"
              className="w-full border px-3 py-2 text-[13px] font-mono-code outline-none"
              style={inputStyle}
            />
          </div>
          <div>
            <label className="mb-1 block text-[12px] font-medium" style={{ color: 'var(--text-secondary)' }}>
              Email
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="email@company.com"
              className="w-full border px-3 py-2 text-[13px] outline-none"
              style={inputStyle}
            />
          </div>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div>
            <label className="mb-1 block text-[12px] font-medium" style={{ color: 'var(--text-secondary)' }}>
              Lead Source
            </label>
            <select
              value={source}
              onChange={(e) => setSource(e.target.value)}
              className="w-full border px-2.5 py-2 text-[13px] outline-none"
              style={inputStyle}
            >
              {LEAD_SOURCES.map((src) => (
                <option key={src} value={src}>
                  {src}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="mb-1 block text-[12px] font-medium" style={{ color: 'var(--text-secondary)' }}>
              Service Domain
            </label>
            <select
              value={service}
              onChange={(e) => setService(e.target.value)}
              className="w-full border px-2.5 py-2 text-[13px] outline-none"
              style={inputStyle}
            >
              {SERVICE_DOMAINS.filter((s) => s !== 'All Services').map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div>
            <label className="mb-1 block text-[12px] font-medium" style={{ color: 'var(--text-secondary)' }}>
              Pipeline Stage
            </label>
            <select
              value={stage}
              onChange={(e) => setStage(e.target.value)}
              className="w-full border px-2.5 py-2 text-[13px] outline-none"
              style={inputStyle}
            >
              <option value="cold">Cold</option>
              <option value="warm">Warm</option>
              <option value="hot">Hot</option>
            </select>
          </div>
          <div>
            <label className="mb-1 block text-[12px] font-medium" style={{ color: 'var(--text-secondary)' }}>
              Quoted Amount (₹)
            </label>
            <input
              type="number"
              min="0"
              value={value}
              onChange={(e) => setValue(e.target.value)}
              placeholder="Optional amount in INR"
              className="w-full border px-3 py-2 text-[13px] tabular-nums outline-none"
              style={inputStyle}
            />
          </div>
        </div>

        <div>
          <label className="mb-1 block text-[12px] font-medium" style={{ color: 'var(--text-secondary)' }}>
            Next Follow-up Date & Time
          </label>
          <input
            type="datetime-local"
            value={nextFollowUp}
            onChange={(e) => setNextFollowUp(e.target.value)}
            className="w-full border px-3 py-2 text-[13px] tabular-nums outline-none"
            style={inputStyle}
          />
        </div>

        <div>
          <label className="mb-1 block text-[12px] font-medium" style={{ color: 'var(--text-secondary)' }}>
            Notes
          </label>
          <textarea
            rows={2}
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder="Client requirements, initial scope, notes…"
            className="w-full border px-3 py-2 text-[13px] outline-none"
            style={inputStyle}
          />
        </div>

        <div className="flex items-center justify-end gap-2 pt-2">
          <button
            type="button"
            onClick={onClose}
            className="btn-press btn-ghost rounded-lg border px-4 py-2 text-[13px] font-medium"
            style={{
              borderColor: 'var(--border-hairline)',
              color: 'var(--text-secondary)',
            }}
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={submitting}
            className="btn-press btn-accent inline-flex items-center gap-2 rounded-lg px-4 py-2 text-[13px] font-semibold"
            style={{
              backgroundColor: 'var(--accent)',
              color: 'var(--accent-contrast)',
            }}
          >
            {submitting && <Loader2 className="h-3.5 w-3.5 animate-spin" />}
            <span>{submitting ? 'Saving…' : 'Save Lead'}</span>
          </button>
        </div>
      </form>
    </ModalShell>
  );
}

// ─── 2. Schedule Discovery / Pitch Meeting Modal (all CRM fields) ─────────────
export function ScheduleMeetingModal({ open, onClose, initialLead = null, onSchedule }) {
  const [client, setClient] = useState(initialLead?.name || '');
  const [company, setCompany] = useState(initialLead?.company || '');
  const [service, setService] = useState(initialLead?.service || 'AI / Website Development');
  const [title, setTitle] = useState('Website Discovery & Scope Consultation');
  const [date, setDate] = useState('2026-12-18');
  const [duration, setDuration] = useState('30 min');
  const [selectedSlot, setSelectedSlot] = useState('03:00 PM');
  const [meetingType, setMeetingType] = useState('Google Meet (Auto Link)');
  const [phone, setPhone] = useState(initialLead?.phone || '');
  const [customUrl, setCustomUrl] = useState(false);
  const [conferenceUrl, setConferenceUrl] = useState('');
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (initialLead) {
      setClient(initialLead.name);
      setCompany(initialLead.company);
      setService(initialLead.service);
      setPhone(initialLead.phone || '');
    }
  }, [initialLead]);

  const consultant = ROUTING_RULES[service] || 'Head Admin (Tech Lead)';

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!client.trim()) return;
    setSubmitting(true);
    setTimeout(() => {
      onSchedule({
        id: `MT-${Math.floor(210 + Math.random() * 800)}`,
        title: title.trim(),
        client: client.trim(),
        company: company.trim() || 'Client',
        service,
        consultant,
        date,
        time: selectedSlot,
        duration,
        type: meetingType,
        status: 'Confirmed',
      });
      setSubmitting(false);
      onClose();
    }, 420);
  };

  return (
    <ModalShell
      open={open}
      onClose={onClose}
      title="Schedule Discovery / Pitch Meeting"
      subtitle={`Auto-routed to ${consultant}`}
      maxWidth="max-w-2xl"
    >
      <form onSubmit={handleSubmit} className="space-y-3.5">
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div>
            <label className="mb-1 block text-[12px] font-medium" style={{ color: 'var(--text-secondary)' }}>
              Client Name *
            </label>
            <input
              required
              value={client}
              onChange={(e) => setClient(e.target.value)}
              placeholder="Contact name"
              className="w-full border px-3 py-2 text-[13px] outline-none"
              style={inputStyle}
            />
          </div>
          <div>
            <label className="mb-1 block text-[12px] font-medium" style={{ color: 'var(--text-secondary)' }}>
              Company
            </label>
            <input
              value={company}
              onChange={(e) => setCompany(e.target.value)}
              placeholder="Company"
              className="w-full border px-3 py-2 text-[13px] outline-none"
              style={inputStyle}
            />
          </div>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div>
            <label className="mb-1 block text-[12px] font-medium" style={{ color: 'var(--text-secondary)' }}>
              Service Domain *
            </label>
            <select
              value={service}
              onChange={(e) => setService(e.target.value)}
              className="w-full border px-2.5 py-2 text-[13px] outline-none"
              style={inputStyle}
            >
              {SERVICE_DOMAINS.filter((s) => s !== 'All Services').map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="mb-1 block text-[12px] font-medium" style={{ color: 'var(--text-secondary)' }}>
              Assigned Consultant
            </label>
            <div
              className="flex h-[38px] items-center border px-3 text-[13px] font-medium"
              style={inputStyle}
            >
              {consultant}
            </div>
          </div>
        </div>

        <div>
          <label className="mb-1 block text-[12px] font-medium" style={{ color: 'var(--text-secondary)' }}>
            Meeting Title *
          </label>
          <input
            required
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full border px-3 py-2 text-[13px] outline-none"
            style={inputStyle}
          />
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div>
            <label className="mb-1 block text-[12px] font-medium" style={{ color: 'var(--text-secondary)' }}>
              Meeting Date *
            </label>
            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="w-full border px-3 py-2 text-[13px] tabular-nums outline-none"
              style={inputStyle}
            />
          </div>
          <div>
            <label className="mb-1 block text-[12px] font-medium" style={{ color: 'var(--text-secondary)' }}>
              Duration
            </label>
            <select
              value={duration}
              onChange={(e) => setDuration(e.target.value)}
              className="w-full border px-2.5 py-2 text-[13px] tabular-nums outline-none"
              style={inputStyle}
            >
              {['15 min', '30 min', '45 min', '60 min'].map((d) => (
                <option key={d} value={d}>
                  {d}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div>
          <div className="mb-1.5 flex items-center justify-between">
            <span className="text-[12px] font-medium" style={{ color: 'var(--text-secondary)' }}>
              Available Slots
            </span>
            <span className="text-[11px]" style={{ color: 'var(--text-muted)' }}>
              Google Calendar Synced · 03:00 PM – 05:00 PM
            </span>
          </div>
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
            {TIME_SLOTS.map((slot) => {
              const active = selectedSlot === slot.time;
              return (
                <button
                  key={slot.time}
                  type="button"
                  disabled={slot.booked}
                  onClick={() => setSelectedSlot(slot.time)}
                  className="btn-press rounded-lg border py-2 text-[12px] font-medium tabular-nums"
                  style={{
                    borderColor: active ? 'var(--accent)' : 'var(--border-hairline)',
                    backgroundColor: active ? 'var(--accent-soft)' : 'var(--bg-subtle)',
                    color: slot.booked
                      ? 'var(--text-muted)'
                      : active
                      ? 'var(--accent)'
                      : 'var(--text-primary)',
                    opacity: slot.booked ? 0.5 : 1,
                    cursor: slot.booked ? 'not-allowed' : 'pointer',
                  }}
                >
                  {slot.time}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div>
            <label className="mb-1 block text-[12px] font-medium" style={{ color: 'var(--text-secondary)' }}>
              Meeting Type
            </label>
            <select
              value={meetingType}
              onChange={(e) => setMeetingType(e.target.value)}
              className="w-full border px-2.5 py-2 text-[13px] outline-none"
              style={inputStyle}
            >
              <option value="Google Meet (Auto Link)">Google Meet (Auto Link)</option>
              <option value="Phone Call">Phone Call</option>
              <option value="In-Person">In-Person</option>
            </select>
          </div>
          <div>
            <label className="mb-1 block text-[12px] font-medium" style={{ color: 'var(--text-secondary)' }}>
              Phone
            </label>
            <input
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="+91 98000 11223"
              className="w-full border px-3 py-2 text-[13px] font-mono-code outline-none"
              style={inputStyle}
            />
          </div>
        </div>

        <div
          className="flex items-center justify-between rounded-lg border px-3 py-2"
          style={{
            backgroundColor: 'var(--accent-soft)',
            borderColor: 'var(--border-hairline)',
          }}
        >
          {customUrl ? (
            <input
              value={conferenceUrl}
              onChange={(e) => setConferenceUrl(e.target.value)}
              placeholder="https://meet.google.com/..."
              className="min-w-0 flex-1 bg-transparent text-[12px] outline-none"
              style={{ color: 'var(--text-primary)' }}
            />
          ) : (
            <span className="text-[12px] font-medium" style={{ color: 'var(--text-primary)' }}>
              Auto-generated on booking — no manual link needed.
            </span>
          )}
          <button
            type="button"
            onClick={() => setCustomUrl((v) => !v)}
            className="ml-3 shrink-0 text-[12px] font-semibold"
            style={{ color: 'var(--accent)' }}
          >
            {customUrl ? 'Use Auto' : 'Custom URL'}
          </button>
        </div>

        <div className="flex items-center justify-end gap-2 pt-2">
          <button
            type="button"
            onClick={onClose}
            className="btn-press btn-ghost rounded-lg border px-4 py-2 text-[13px] font-medium"
            style={{
              borderColor: 'var(--border-hairline)',
              color: 'var(--text-secondary)',
            }}
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={submitting}
            className="btn-press btn-accent inline-flex items-center gap-2 rounded-lg px-4 py-2 text-[13px] font-semibold"
            style={{
              backgroundColor: 'var(--accent)',
              color: 'var(--accent-contrast)',
            }}
          >
            {submitting ? (
              <Loader2 className="h-3.5 w-3.5 animate-spin" />
            ) : (
              <CheckCircle2 className="h-3.5 w-3.5" />
            )}
            <span>{submitting ? 'Scheduling…' : 'Schedule & Generate Link'}</span>
          </button>
        </div>
      </form>
    </ModalShell>
  );
}

// ─── 3. CRM Quick Guides Modal ───────────────────────────────────────────────
export function GuidesModal({ open, onClose, onReportConfusing, onNotify }) {
  const [guides, setGuides] = useState(QUICK_GUIDES);
  const completedCount = guides.filter((g) => g.completed).length;

  const toggleGuide = (id) => {
    setGuides((prev) =>
      prev.map((g) => (g.id === id ? { ...g, completed: !g.completed } : g))
    );
    onNotify('Updated guide progress');
  };

  return (
    <ModalShell
      open={open}
      onClose={onClose}
      title="CRM Quick Guides"
      subtitle={`${completedCount} of ${guides.length} sessions completed · Tap any topic to mark done`}
    >
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {guides.map((guide) => (
          <button
            key={guide.id}
            type="button"
            onClick={() => toggleGuide(guide.id)}
            className="btn-press rounded-xl border p-3.5 text-left"
            style={{
              backgroundColor: guide.completed ? 'var(--accent-soft)' : 'var(--bg-subtle)',
              borderColor: guide.completed ? 'var(--accent)' : 'var(--border-hairline)',
            }}
          >
            <div className="flex items-start justify-between gap-2">
              <span className="text-[13px] font-semibold" style={{ color: 'var(--text-primary)' }}>
                {guide.title}
              </span>
              <span
                className="inline-flex shrink-0 items-center gap-1 text-[11px] font-semibold tabular-nums"
                style={{ color: guide.completed ? 'var(--accent)' : 'var(--warning)' }}
              >
                {guide.completed && <Check className="h-3 w-3" />}
                {guide.completed ? 'Done' : guide.duration}
              </span>
            </div>
            <p className="mt-1.5 text-[12px] leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
              {guide.description}
            </p>
          </button>
        ))}
      </div>

      <div className="mt-4 flex items-center justify-between pt-2">
        <button
          type="button"
          onClick={() => {
            onClose();
            onReportConfusing();
          }}
          className="btn-press btn-ghost inline-flex items-center gap-1.5 rounded-lg border px-3 py-2 text-[12px] font-medium"
          style={{
            borderColor: 'var(--border-hairline)',
            color: 'var(--text-secondary)',
          }}
        >
          <BookOpen className="h-3.5 w-3.5" />
          <span>Report a confusing screen</span>
        </button>
        <button
          type="button"
          onClick={onClose}
          className="btn-press btn-accent rounded-lg px-4 py-2 text-[13px] font-semibold"
          style={{
            backgroundColor: 'var(--accent)',
            color: 'var(--accent-contrast)',
          }}
        >
          Close
        </button>
      </div>
    </ModalShell>
  );
}

// ─── 4. Feedback & Suggestions Modal ─────────────────────────────────────────
const FEEDBACK_CATEGORIES = [
  'Feature Idea',
  'Something Confusing',
  'Bug / Problem',
  'Other Note',
];

export function FeedbackModal({ open, onClose, activeView, defaultCategory = 'Feature Idea', onNotify }) {
  const [category, setCategory] = useState(defaultCategory);
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    setCategory(defaultCategory);
  }, [defaultCategory]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!message.trim()) return;
    setSubmitting(true);
    setTimeout(() => {
      setSubmitting(false);
      setMessage('');
      onClose();
      onNotify(`Feedback sent (${category})`);
    }, 400);
  };

  return (
    <ModalShell
      open={open}
      onClose={onClose}
      title="Any Feedback or Suggestions?"
      subtitle={`Share a bug, confusing step, or idea — screen: ${activeView}`}
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-2 gap-2">
          {FEEDBACK_CATEGORIES.map((cat) => {
            const active = category === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className="btn-press rounded-lg border px-3 py-2 text-[12px] font-medium"
                style={{
                  borderColor: active ? 'var(--accent)' : 'var(--border-hairline)',
                  backgroundColor: active ? 'var(--accent-soft)' : 'var(--bg-subtle)',
                  color: active ? 'var(--accent)' : 'var(--text-primary)',
                }}
              >
                {cat}
              </button>
            );
          })}
        </div>

        <div>
          <label className="mb-1 block text-[12px] font-medium" style={{ color: 'var(--text-secondary)' }}>
            Your Message
          </label>
          <textarea
            required
            rows={4}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Tell us what's not working clearly or what would make your daily work easier…"
            className="w-full border px-3 py-2 text-[13px] outline-none"
            style={inputStyle}
          />
        </div>

        <div className="flex items-center justify-end gap-2">
          <button
            type="button"
            onClick={onClose}
            className="btn-press btn-ghost rounded-lg border px-4 py-2 text-[13px] font-medium"
            style={{
              borderColor: 'var(--border-hairline)',
              color: 'var(--text-secondary)',
            }}
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={submitting}
            className="btn-press btn-accent inline-flex items-center gap-2 rounded-lg px-4 py-2 text-[13px] font-semibold"
            style={{
              backgroundColor: 'var(--accent)',
              color: 'var(--accent-contrast)',
            }}
          >
            {submitting ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Send className="h-3.5 w-3.5" />}
            <span>{submitting ? 'Sending…' : 'Send Feedback'}</span>
          </button>
        </div>
      </form>
    </ModalShell>
  );
}

// ─── 5. Send WhatsApp Follow-Up Modal ───────────────────────────────────────
const WHATSAPP_TEMPLATES = {
  'Quick Intro': (lead) =>
    `Hi ${lead.name}, Alex from TheCorent. Wanted to quickly introduce our ${lead.service} solutions for ${lead.company}. Let me know a good time for a 5-minute call.`,
  'Service Pitch': (lead) =>
    `Hi ${lead.name}, Alex from TheCorent. Sharing a quick note as discussed — we build custom websites and practical AI tools that cut down manual work for ${lead.company}. Happy to walk you through 2 quick examples when you're free.`,
  'Missed Call': (lead) =>
    `Hi ${lead.name}, tried reaching you on ${lead.phone} regarding ${lead.company}. Please let me know when it's a convenient time to connect.`,
  'Meeting Reminder': (lead) =>
    `Hi ${lead.name}, gentle reminder about our upcoming discovery call for ${lead.company}. Looking forward to speaking with you!`,
};

export function WhatsAppModal({ open, lead, onClose, onNotify }) {
  const [template, setTemplate] = useState('Service Pitch');
  const [message, setMessage] = useState('');

  useEffect(() => {
    if (lead) {
      setTemplate('Service Pitch');
      setMessage(WHATSAPP_TEMPLATES['Service Pitch'](lead));
    }
  }, [lead]);

  const handleSelectTemplate = (tpl) => {
    setTemplate(tpl);
    if (lead) {
      setMessage(WHATSAPP_TEMPLATES[tpl](lead));
    }
  };

  const handleOpenWhatsApp = () => {
    if (!lead) return;
    const digits = lead.phone.replace(/\D/g, '');
    const url = `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank', 'noopener,noreferrer');
    onNotify(`Opened WhatsApp for ${lead.name}`);
    onClose();
  };

  return (
    <ModalShell
      open={open}
      onClose={onClose}
      title="Send WhatsApp Follow-Up"
      subtitle={lead ? `To: ${lead.name} (${lead.company})` : ''}
    >
      <div className="space-y-4">
        <div className="flex flex-wrap gap-1.5">
          {Object.keys(WHATSAPP_TEMPLATES).map((tpl) => {
            const active = template === tpl;
            return (
              <button
                key={tpl}
                type="button"
                onClick={() => handleSelectTemplate(tpl)}
                className="btn-press rounded-lg border px-3 py-1.5 text-[12px] font-medium"
                style={{
                  borderColor: active ? 'var(--accent)' : 'var(--border-hairline)',
                  backgroundColor: active ? 'var(--accent-soft)' : 'var(--bg-subtle)',
                  color: active ? 'var(--accent)' : 'var(--text-primary)',
                }}
              >
                {tpl}
              </button>
            );
          })}
        </div>

        <div>
          <label className="mb-1 block text-[12px] font-medium" style={{ color: 'var(--text-secondary)' }}>
            Message (feel free to tweak)
          </label>
          <textarea
            rows={4}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            className="w-full border px-3 py-2 text-[13px] leading-relaxed outline-none"
            style={inputStyle}
          />
        </div>

        <div className="flex items-center justify-end gap-2">
          <button
            type="button"
            onClick={onClose}
            className="btn-press btn-ghost rounded-lg border px-4 py-2 text-[13px] font-medium"
            style={{
              borderColor: 'var(--border-hairline)',
              color: 'var(--text-secondary)',
            }}
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={handleOpenWhatsApp}
            className="btn-press btn-accent hover-nudge inline-flex items-center gap-2 rounded-lg px-4 py-2 text-[13px] font-semibold"
            style={{
              backgroundColor: 'var(--accent)',
              color: 'var(--accent-contrast)',
            }}
          >
            <MessageSquare className="h-3.5 w-3.5" />
            <span>Open WhatsApp</span>
            <ExternalLink className="nudge-child h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </ModalShell>
  );
}

// ─── 6. Lead Detail Slide-Over Aside ─────────────────────────────────────────
const LEAD_STATUSES = [
  'New',
  'Contacted',
  'Qualified',
  'Proposal',
  'Won',
  'Lost',
  'Nurture',
  'Ghosted',
];

export function LeadDetailDrawer({
  lead,
  onClose,
  onUpdateLead,
  onDeleteLead,
  onScheduleLead,
  onWhatsApp,
  onNotify,
}) {
  const [note, setNote] = useState('');
  const [recording, setRecording] = useState(false);
  const [tasks, setTasks] = useState([]);
  const [taskInput, setTaskInput] = useState('');

  useEffect(() => {
    setNote('');
    setRecording(false);
    setTasks(lead?.tasks || []);
    setTaskInput('');
  }, [lead]);

  const handleAddTask = (e) => {
    e.preventDefault();
    if (!taskInput.trim() || !lead) return;
    const nextTasks = [...tasks, { id: Date.now(), text: taskInput.trim(), done: false }];
    setTasks(nextTasks);
    onUpdateLead(lead.id, { tasks: nextTasks });
    setTaskInput('');
  };

  const toggleTask = (taskId) => {
    if (!lead) return;
    const nextTasks = tasks.map((t) => (t.id === taskId ? { ...t, done: !t.done } : t));
    setTasks(nextTasks);
    onUpdateLead(lead.id, { tasks: nextTasks });
  };

  return (
    <AnimatePresence>
      {lead && (
        <div className="fixed inset-0 z-50 flex justify-end">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18, ease: EASE_OUT }}
            onClick={onClose}
            className="fixed inset-0 bg-black/35"
          />
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.24, ease: EASE_IN_OUT }}
            style={{
              backgroundColor: 'var(--bg-surface)',
              borderColor: 'var(--border-hairline)',
              boxShadow: 'var(--shadow-lg)',
              willChange: 'transform',
            }}
            className="relative z-10 flex h-full w-full max-w-lg flex-col overflow-y-auto border-l p-6"
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-3">
              <div>
                <h2 className="text-lg font-semibold" style={{ color: 'var(--text-primary)' }}>
                  {lead.name}
                </h2>
                <p className="text-[13px]" style={{ color: 'var(--text-secondary)' }}>
                  {lead.company}
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="tap-target btn-press btn-ghost flex h-8 w-8 items-center justify-center rounded-lg"
                style={{ color: 'var(--text-muted)' }}
                aria-label="Close drawer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Stage & Status */}
            <div className="mt-4 space-y-2.5 border-b pb-4" style={{ borderColor: 'var(--border-hairline)' }}>
              <div className="flex items-center justify-between gap-3">
                <span className="text-[12px] font-medium" style={{ color: 'var(--text-muted)' }}>
                  Stage
                </span>
                <div className="flex items-center gap-1.5">
                  {['cold', 'warm', 'hot'].map((st) => {
                    const active = lead.stage === st;
                    return (
                      <button
                        key={st}
                        type="button"
                        onClick={() => {
                          onUpdateLead(lead.id, { stage: st });
                          onNotify(`Stage updated to ${st}`);
                        }}
                        className="btn-press rounded-md border px-2.5 py-1 text-[12px] font-medium capitalize"
                        style={{
                          borderColor: active ? 'var(--accent)' : 'var(--border-hairline)',
                          backgroundColor: active ? 'var(--accent-soft)' : 'transparent',
                          color: active ? 'var(--accent)' : 'var(--text-secondary)',
                        }}
                      >
                        {st}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="flex items-center justify-between gap-3">
                <span className="text-[12px] font-medium" style={{ color: 'var(--text-muted)' }}>
                  Status
                </span>
                <select
                  value={lead.status}
                  onChange={(e) => {
                    onUpdateLead(lead.id, { status: e.target.value });
                    onNotify(`Status updated to ${e.target.value}`);
                  }}
                  className="rounded-lg border px-2.5 py-1 text-[12px] font-medium outline-none"
                  style={inputStyle}
                >
                  {LEAD_STATUSES.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="mt-4 flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => onNotify(`Dialing ${lead.phone}…`)}
                className="btn-press btn-accent inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-[12px] font-semibold"
                style={{
                  backgroundColor: 'var(--accent)',
                  color: 'var(--accent-contrast)',
                }}
              >
                <Phone className="h-3.5 w-3.5" />
                <span>Call & Log</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onWhatsApp(lead);
                }}
                className="btn-press btn-ghost inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-[12px] font-medium"
                style={{
                  borderColor: 'var(--border-hairline)',
                  color: 'var(--accent)',
                }}
              >
                <MessageSquare className="h-3.5 w-3.5" />
                <span>WhatsApp</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onScheduleLead(lead);
                }}
                className="btn-press btn-ghost inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-[12px] font-medium"
                style={{
                  borderColor: 'var(--border-hairline)',
                  color: 'var(--text-primary)',
                }}
              >
                <Calendar className="h-3.5 w-3.5" />
                <span>Schedule Meeting</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  onDeleteLead(lead.id);
                  onClose();
                }}
                className="btn-press btn-ghost ml-auto inline-flex items-center gap-1 rounded-lg border px-2.5 py-1.5 text-[12px] font-medium"
                style={{
                  borderColor: 'var(--border-hairline)',
                  color: 'var(--danger)',
                }}
              >
                <Trash2 className="h-3.5 w-3.5" />
                <span>Delete</span>
              </button>
            </div>

            {/* Contact & Details Grid */}
            <div
              className="mt-5 grid grid-cols-2 gap-3 rounded-xl border p-3.5"
              style={{
                backgroundColor: 'var(--bg-subtle)',
                borderColor: 'var(--border-hairline)',
              }}
            >
              <div>
                <div className="text-[11px]" style={{ color: 'var(--text-muted)' }}>
                  Phone
                </div>
                <div className="mt-0.5 text-[12px] font-mono-code" style={{ color: 'var(--text-primary)' }}>
                  {lead.phone}
                </div>
              </div>
              <div>
                <div className="text-[11px]" style={{ color: 'var(--text-muted)' }}>
                  Email
                </div>
                <div className="mt-0.5 truncate text-[12px]" style={{ color: 'var(--text-primary)' }}>
                  {lead.email || '—'}
                </div>
              </div>
              <div>
                <div className="text-[11px]" style={{ color: 'var(--text-muted)' }}>
                  Service Domain
                </div>
                <div className="mt-0.5 text-[12px] font-medium" style={{ color: 'var(--text-primary)' }}>
                  {lead.service}
                </div>
              </div>
              <div>
                <div className="text-[11px]" style={{ color: 'var(--text-muted)' }}>
                  Agreed / Est. Value
                </div>
                <div
                  className="mt-0.5 text-[12px] font-semibold tabular-nums"
                  style={{ color: lead.value > 0 ? 'var(--text-primary)' : 'var(--accent)' }}
                >
                  {lead.value > 0 ? `₹${lead.value.toLocaleString('en-IN')}` : 'Quotation Pending'}
                </div>
              </div>
              <div className="col-span-2 flex flex-wrap items-center justify-between gap-2 border-t pt-2.5" style={{ borderColor: 'var(--border-hairline)' }}>
                <div>
                  <div className="text-[11px]" style={{ color: 'var(--text-muted)' }}>
                    Next Follow-up
                  </div>
                  <div className="text-[12px] font-medium tabular-nums" style={{ color: 'var(--text-primary)' }}>
                    {lead.followUp}
                  </div>
                </div>
                <div className="flex items-center gap-1">
                  {['+2 Hrs', 'Tom 11 AM', 'Tom 4 PM'].map((chip) => (
                    <button
                      key={chip}
                      type="button"
                      onClick={() => {
                        onUpdateLead(lead.id, { followUp: chip, isDue: true });
                        onNotify(`Follow-up set to ${chip}`);
                      }}
                      className="btn-press rounded-md border px-2 py-1 text-[11px] font-medium"
                      style={{
                        borderColor: 'var(--border-hairline)',
                        backgroundColor: 'var(--bg-surface)',
                        color: 'var(--text-secondary)',
                      }}
                    >
                      {chip}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Notes & Scope Overview */}
            <div className="mt-5 space-y-2">
              <div className="text-[12px] font-semibold" style={{ color: 'var(--text-secondary)' }}>
                Notes & Scope Overview
              </div>
              {lead.note && (
                <div
                  className="rounded-lg border px-3 py-2 text-[12px]"
                  style={{
                    backgroundColor: 'var(--bg-subtle)',
                    borderColor: 'var(--border-hairline)',
                    color: 'var(--text-primary)',
                  }}
                >
                  {lead.note}
                </div>
              )}
              <textarea
                rows={2}
                value={note}
                onChange={(e) => setNote(e.target.value)}
                placeholder="Add a quick text note…"
                className="w-full rounded-lg border p-2.5 text-[12px] outline-none"
                style={inputStyle}
              />
              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={() => {
                    if (!note.trim()) return;
                    onUpdateLead(lead.id, { note: note.trim() });
                    setNote('');
                    onNotify('Saved text note');
                  }}
                  className="btn-press btn-accent inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-[12px] font-semibold"
                  style={{
                    backgroundColor: 'var(--accent)',
                    color: 'var(--accent-contrast)',
                  }}
                >
                  <Sparkles className="h-3.5 w-3.5" />
                  <span>Save Text Note</span>
                </button>
              </div>
            </div>

            {/* Record Voice Memo */}
            <div
              className="mt-5 flex items-center justify-between rounded-xl border p-3"
              style={{
                backgroundColor: 'var(--bg-subtle)',
                borderColor: 'var(--border-hairline)',
              }}
            >
              <div className="flex items-center gap-2">
                <Mic className="h-4 w-4" style={{ color: recording ? 'var(--danger)' : 'var(--text-muted)' }} />
                <span className="text-[12px] font-medium" style={{ color: 'var(--text-primary)' }}>
                  {recording ? 'Recording voice memo…' : 'Voice Memo'}
                </span>
              </div>
              <button
                type="button"
                onClick={() => {
                  const next = !recording;
                  setRecording(next);
                  if (!next) onNotify('Voice memo saved');
                }}
                className="btn-press inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-[12px] font-semibold"
                style={{
                  backgroundColor: recording ? 'var(--danger)' : 'var(--danger-soft)',
                  color: recording ? '#FFFFFF' : 'var(--danger)',
                }}
              >
                {recording ? <Square className="h-3 w-3" /> : <Mic className="h-3 w-3" />}
                <span>{recording ? 'Stop' : 'Record Voice Note'}</span>
              </button>
            </div>

            {/* Tasks & Follow-up Actions */}
            <div className="mt-5 space-y-2.5">
              <div className="text-[12px] font-semibold" style={{ color: 'var(--text-secondary)' }}>
                Tasks & Follow-up Actions
              </div>
              {tasks.length === 0 ? (
                <p className="text-[12px]" style={{ color: 'var(--text-muted)' }}>
                  No pending tasks.
                </p>
              ) : (
                <div className="space-y-1.5">
                  {tasks.map((t) => (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() => toggleTask(t.id)}
                      className="flex w-full items-center gap-2 rounded-lg border px-2.5 py-1.5 text-left text-[12px]"
                      style={{
                        borderColor: 'var(--border-hairline)',
                        color: t.done ? 'var(--text-muted)' : 'var(--text-primary)',
                        textDecoration: t.done ? 'line-through' : 'none',
                      }}
                    >
                      <Check className="h-3.5 w-3.5 shrink-0" style={{ color: t.done ? 'var(--accent)' : 'var(--text-muted)' }} />
                      <span>{t.text}</span>
                    </button>
                  ))}
                </div>
              )}
              <form onSubmit={handleAddTask} className="flex gap-2">
                <input
                  value={taskInput}
                  onChange={(e) => setTaskInput(e.target.value)}
                  placeholder="Add task and press Enter…"
                  className="min-w-0 flex-1 rounded-lg border px-3 py-1.5 text-[12px] outline-none"
                  style={inputStyle}
                />
                <button
                  type="submit"
                  className="btn-press btn-ghost inline-flex items-center gap-1 rounded-lg border px-3 py-1.5 text-[12px] font-medium"
                  style={{
                    borderColor: 'var(--border-hairline)',
                    color: 'var(--text-primary)',
                  }}
                >
                  <Plus className="h-3.5 w-3.5" />
                  <span>Add</span>
                </button>
              </form>
            </div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
