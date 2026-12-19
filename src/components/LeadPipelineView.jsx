import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Phone,
  MessageSquare,
  Clock,
  ArrowRight,
  Plus,
  Check,
  Copy,
  Sparkles,
} from 'lucide-react';
import {
  OdometerNumber,
  Tooltip,
  AnchoredPopover,
  StaggerGroup,
  StaggerItem,
  EASE_OUT,
  DURATION_VIEW,
} from './motion/MotionPrimitives';

const STAGES = [
  { id: 'cold', label: 'Cold Prospects', dotColor: '#3B82F6' },
  { id: 'warm', label: 'Warm Leads', dotColor: '#F59E0B' },
  { id: 'hot', label: 'Hot Deals', dotColor: '#10B981' },
];

function formatINR(amount) {
  if (!amount) return '₹0';
  return `₹${amount.toLocaleString('en-IN')}`;
}

function LeadCard({ lead, onPromote, onReschedule, onSelect, onNotify, onWhatsApp, stageColumnRefs }) {
  const [popoverOpen, setPopoverOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const clockBtnRef = useRef(null);
  const cardRef = useRef(null);

  const nextStage = lead.stage === 'cold' ? 'warm' : lead.stage === 'warm' ? 'hot' : null;
  const nextStageLabel = nextStage === 'warm' ? 'Warm' : nextStage === 'hot' ? 'Hot' : null;

  const handleCopyPhone = (e) => {
    e.stopPropagation();
    navigator.clipboard?.writeText(lead.phone).catch(() => {});
    setCopied(true);
    onNotify(`Copied ${lead.phone}`);
    setTimeout(() => setCopied(false), 1400);
  };

  const handlePromoteClick = (e) => {
    e.stopPropagation();
    if (!nextStage) return;
    const fromRect = cardRef.current?.getBoundingClientRect();
    const toRect = stageColumnRefs.current[nextStage]?.getBoundingClientRect();
    onPromote(lead.id, nextStage, fromRect, toRect, lead.name);
  };

  return (
    <motion.div
      ref={cardRef}
      layout
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: DURATION_VIEW, ease: EASE_OUT }}
      onClick={() => onSelect(lead)}
      style={{
        backgroundColor: 'var(--bg-surface)',
        borderColor: 'var(--border-hairline)',
        borderRadius: 'var(--radius-card)',
        padding: '14px',
        boxShadow: 'var(--shadow-sm)',
        willChange: 'transform, opacity',
      }}
      className="cursor-pointer border"
    >
      {/* Top row: Name + Due indicator + Quick Call/WhatsApp */}
      <div className="flex items-start justify-between gap-2">
        <div className="min-w-0">
          <div className="flex items-center gap-2">
            <h4
              className="truncate text-[14px] font-semibold leading-snug"
              style={{ color: 'var(--text-primary)' }}
            >
              {lead.name}
            </h4>
            {lead.isDue && (
              <span
                className="inline-flex shrink-0 items-center gap-1 text-[11px] font-medium tabular-nums"
                style={{ color: lead.followUp.includes('Overdue') ? 'var(--danger)' : 'var(--warning)' }}
              >
                <span
                  className="h-1.5 w-1.5 rounded-full"
                  style={{
                    backgroundColor: lead.followUp.includes('Overdue')
                      ? 'var(--danger)'
                      : 'var(--warning)',
                  }}
                />
                {lead.followUp}
              </span>
            )}
          </div>
          <p className="mt-0.5 truncate text-[12px]" style={{ color: 'var(--text-secondary)' }}>
            {lead.company}
          </p>
        </div>

        {/* Consistent 44px tap-target icon actions */}
        <div className="flex shrink-0 items-center gap-1" onClick={(e) => e.stopPropagation()}>
          <Tooltip label="WhatsApp">
            <button
              type="button"
              onClick={() => onWhatsApp(lead)}
              className="tap-target btn-press btn-ghost flex h-8 w-8 items-center justify-center rounded-lg border"
              style={{
                borderColor: 'var(--border-hairline)',
                color: 'var(--accent)',
              }}
              aria-label={`WhatsApp ${lead.name}`}
            >
              <MessageSquare className="h-3.5 w-3.5" strokeWidth={1.75} />
            </button>
          </Tooltip>
          <Tooltip label="Call lead">
            <button
              type="button"
              onClick={() => onNotify(`Dialing ${lead.phone}…`)}
              className="tap-target btn-press btn-accent flex h-8 w-8 items-center justify-center rounded-lg"
              style={{
                backgroundColor: 'var(--accent)',
                color: 'var(--accent-contrast)',
              }}
              aria-label={`Call ${lead.name}`}
            >
              <Phone className="h-3.5 w-3.5" strokeWidth={1.75} />
            </button>
          </Tooltip>
        </div>
      </div>

      {/* Phone (mono only where needed) + Quotation */}
      <div className="mt-3 flex items-center justify-between gap-2">
        <button
          type="button"
          onClick={handleCopyPhone}
          className="btn-press inline-flex items-center gap-1.5 rounded-md px-1.5 py-0.5 text-[12px] font-mono-code"
          style={{
            color: 'var(--text-secondary)',
            backgroundColor: 'var(--bg-elevated)',
          }}
        >
          <span>{lead.phone}</span>
          {copied ? (
            <Check className="h-3 w-3" style={{ color: 'var(--accent)' }} />
          ) : (
            <Copy className="h-3 w-3 opacity-60" />
          )}
        </button>

        <span
          className="text-[12px] font-semibold tabular-nums"
          style={{ color: lead.value > 0 ? 'var(--text-primary)' : 'var(--text-muted)' }}
        >
          {lead.value > 0 ? formatINR(lead.value) : '₹0'}
        </span>
      </div>

      {/* Concise 1-line note without redundant "Note:" label */}
      {lead.note && (
        <p
          className="mt-2.5 line-clamp-1 text-[12px]"
          style={{ color: 'var(--text-muted)' }}
        >
          {lead.note}
        </p>
      )}

      {/* Clean footer: Reschedule popover + Promote arc action */}
      <div
        className="mt-3 flex items-center justify-between border-t pt-2.5"
        style={{ borderColor: 'var(--border-hairline)' }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative">
          <button
            ref={clockBtnRef}
            type="button"
            onClick={() => setPopoverOpen((v) => !v)}
            className="btn-press btn-ghost inline-flex items-center gap-1.5 rounded-lg px-2 py-1 text-[12px] font-medium"
            style={{ color: 'var(--text-secondary)' }}
          >
            <Clock className="h-3.5 w-3.5" strokeWidth={1.75} />
            <span>Follow-up</span>
          </button>

          <AnchoredPopover
            open={popoverOpen}
            onClose={() => setPopoverOpen(false)}
            triggerRef={clockBtnRef}
            align="left"
            className="w-44 rounded-xl p-1.5"
          >
            {[
              { label: 'In 2 hours', value: 'Today, +2h' },
              { label: 'Tomorrow 11:00 AM', value: 'Tomorrow, 11:00 AM' },
              { label: 'Tomorrow 4:00 PM', value: 'Tomorrow, 4:00 PM' },
              { label: 'Dismiss reminder', value: 'Scheduled' },
            ].map((opt) => (
              <button
                key={opt.label}
                type="button"
                onClick={() => {
                  onReschedule(lead.id, opt.value, opt.label !== 'Dismiss reminder');
                  setPopoverOpen(false);
                }}
                className="btn-ghost flex w-full items-center rounded-lg px-2.5 py-1.5 text-left text-[12px]"
                style={{ color: 'var(--text-primary)' }}
              >
                {opt.label}
              </button>
            ))}
          </AnchoredPopover>
        </div>

        {nextStage && (
          <button
            type="button"
            onClick={handlePromoteClick}
            className="btn-press hover-nudge inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-[12px] font-medium"
            style={{
              backgroundColor: 'var(--accent-soft)',
              color: 'var(--accent)',
            }}
          >
            <span>Move to {nextStageLabel}</span>
            <ArrowRight className="nudge-child h-3.5 w-3.5" strokeWidth={1.75} />
          </button>
        )}
      </div>
    </motion.div>
  );
}

// Concept 3 ("Compact Velocity"): Split-pane master-detail view for rapid BDE calling
function VelocitySplitView({ leads, onPromote, onReschedule, onNotify, onWhatsApp, onScheduleLead }) {
  const [selectedId, setSelectedId] = useState(leads[0]?.id || null);
  const selectedLead = leads.find((l) => l.id === selectedId) || leads[0] || null;

  return (
    <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
      {/* Left compact queue */}
      <div
        className="overflow-hidden border lg:col-span-5"
        style={{
          backgroundColor: 'var(--bg-surface)',
          borderColor: 'var(--border-hairline)',
          borderRadius: 'var(--radius-panel)',
        }}
      >
        <div
          className="flex items-center justify-between border-b px-4 py-2.5"
          style={{ borderColor: 'var(--border-hairline)' }}
        >
          <span className="text-[12px] font-semibold" style={{ color: 'var(--text-secondary)' }}>
            Active Queue ({leads.length})
          </span>
          <span className="text-[11px] tabular-nums" style={{ color: 'var(--text-muted)' }}>
            Click to inspect
          </span>
        </div>
        <div className="divide-y" style={{ borderColor: 'var(--border-hairline)' }}>
          {leads.map((lead) => {
            const active = selectedLead?.id === lead.id;
            return (
              <button
                key={lead.id}
                type="button"
                onClick={() => setSelectedId(lead.id)}
                className="flex w-full items-center justify-between gap-3 px-4 py-2.5 text-left"
                style={{
                  backgroundColor: active ? 'var(--accent-soft)' : 'transparent',
                }}
              >
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <span
                      className="h-2 w-2 shrink-0 rounded-full"
                      style={{
                        backgroundColor:
                          lead.stage === 'hot'
                            ? '#10B981'
                            : lead.stage === 'warm'
                            ? '#F59E0B'
                            : '#3B82F6',
                      }}
                    />
                    <span
                      className="truncate text-[13px] font-semibold"
                      style={{ color: 'var(--text-primary)' }}
                    >
                      {lead.name}
                    </span>
                  </div>
                  <p className="mt-0.5 truncate pl-4 text-[11px]" style={{ color: 'var(--text-muted)' }}>
                    {lead.company}
                  </p>
                </div>
                <div className="shrink-0 text-right">
                  <div className="text-[12px] font-semibold tabular-nums" style={{ color: 'var(--text-primary)' }}>
                    {formatINR(lead.value)}
                  </div>
                  <div
                    className="text-[11px] tabular-nums"
                    style={{ color: lead.isDue ? 'var(--danger)' : 'var(--text-muted)' }}
                  >
                    {lead.followUp}
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Right live inspector */}
      <div
        className="border p-5 lg:col-span-7"
        style={{
          backgroundColor: 'var(--bg-surface)',
          borderColor: 'var(--border-hairline)',
          borderRadius: 'var(--radius-panel)',
        }}
      >
        {selectedLead ? (
          <div>
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-mono-code text-[11px]" style={{ color: 'var(--text-muted)' }}>
                    {selectedLead.id}
                  </span>
                  <span className="text-[11px]" style={{ color: 'var(--text-muted)' }}>
                    · {selectedLead.source}
                  </span>
                </div>
                <h3 className="mt-1 text-lg font-semibold" style={{ color: 'var(--text-primary)' }}>
                  {selectedLead.name}
                </h3>
                <p className="text-[13px]" style={{ color: 'var(--text-secondary)' }}>
                  {selectedLead.company} · {selectedLead.service}
                </p>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => onWhatsApp(selectedLead)}
                  className="btn-press btn-ghost inline-flex items-center gap-1.5 rounded-lg border px-3 py-2 text-[13px] font-medium"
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
                  onClick={() => onNotify(`Dialing ${selectedLead.phone}…`)}
                  className="btn-press btn-accent inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-[13px] font-medium"
                  style={{
                    backgroundColor: 'var(--accent)',
                    color: 'var(--accent-contrast)',
                  }}
                >
                  <Phone className="h-3.5 w-3.5" />
                  <span>Call</span>
                </button>
                <button
                  type="button"
                  onClick={() => onScheduleLead(selectedLead)}
                  className="btn-press btn-ghost inline-flex items-center gap-1.5 rounded-lg border px-3 py-2 text-[13px] font-medium"
                  style={{
                    borderColor: 'var(--border-hairline)',
                    color: 'var(--text-primary)',
                  }}
                >
                  <Sparkles className="h-3.5 w-3.5" style={{ color: 'var(--accent)' }} />
                  <span>Schedule Pitch</span>
                </button>
              </div>
            </div>

            <div className="mt-5 grid grid-cols-3 gap-3">
              {[
                { label: 'Phone', value: selectedLead.phone, mono: true },
                { label: 'Quotation', value: formatINR(selectedLead.value), mono: false },
                { label: 'Next Follow-up', value: selectedLead.followUp, mono: false },
              ].map((item) => (
                <div
                  key={item.label}
                  className="rounded-lg border p-3"
                  style={{
                    backgroundColor: 'var(--bg-subtle)',
                    borderColor: 'var(--border-hairline)',
                  }}
                >
                  <div className="text-[11px] font-medium" style={{ color: 'var(--text-muted)' }}>
                    {item.label}
                  </div>
                  <div
                    className={`mt-1 text-[13px] font-semibold tabular-nums ${
                      item.mono ? 'font-mono-code' : ''
                    }`}
                    style={{ color: 'var(--text-primary)' }}
                  >
                    {item.value}
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-5">
              <div className="text-[12px] font-medium" style={{ color: 'var(--text-secondary)' }}>
                Latest Call Note
              </div>
              <div
                className="mt-1.5 rounded-lg border p-3 text-[13px]"
                style={{
                  backgroundColor: 'var(--bg-subtle)',
                  borderColor: 'var(--border-hairline)',
                  color: 'var(--text-primary)',
                }}
              >
                {selectedLead.note}
              </div>
            </div>

            <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t pt-4" style={{ borderColor: 'var(--border-hairline)' }}>
              <div className="flex items-center gap-1.5">
                {STAGES.map((st) => (
                  <button
                    key={st.id}
                    type="button"
                    onClick={() => onPromote(selectedLead.id, st.id, null, null, selectedLead.name)}
                    className="btn-press rounded-lg border px-2.5 py-1.5 text-[12px] font-medium"
                    style={{
                      borderColor:
                        selectedLead.stage === st.id ? 'var(--accent)' : 'var(--border-hairline)',
                      backgroundColor:
                        selectedLead.stage === st.id ? 'var(--accent-soft)' : 'transparent',
                      color:
                        selectedLead.stage === st.id ? 'var(--accent)' : 'var(--text-secondary)',
                    }}
                  >
                    {st.label}
                  </button>
                ))}
              </div>
              <button
                type="button"
                onClick={() => onReschedule(selectedLead.id, 'Tomorrow, 11:00 AM', true)}
                className="btn-press btn-ghost rounded-lg px-2.5 py-1.5 text-[12px] font-medium"
                style={{ color: 'var(--text-secondary)' }}
              >
                Snooze to Tomorrow 11 AM
              </button>
            </div>
          </div>
        ) : (
          <p className="text-sm" style={{ color: 'var(--text-muted)' }}>
            Select a lead from the queue.
          </p>
        )}
      </div>
    </div>
  );
}

export default function LeadPipelineView({
  leads,
  concept,
  onPromote,
  onReschedule,
  onSelectLead,
  onNewLeadInStage,
  onNotify,
  onWhatsApp,
  onScheduleLead,
}) {
  const stageColumnRefs = useRef({});

  const totalValue = leads.reduce((sum, l) => sum + (l.value || 0), 0);
  const dueCount = leads.filter((l) => l.isDue).length;
  const wonCount = leads.filter((l) => l.status === 'Won').length;

  return (
    <div className="space-y-4">
      {/* Compact KPI Strip with Odometer Numbers */}
      <StaggerGroup className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {[
          { label: 'Pipeline Quote', value: totalValue, prefix: '₹' },
          { label: 'Total Leads', value: leads.length, prefix: '' },
          { label: 'Follow-ups Due', value: dueCount, prefix: '' },
          { label: 'Deals Won', value: wonCount, prefix: '' },
        ].map((kpi) => (
          <StaggerItem
            key={kpi.label}
            className="border px-4 py-3"
            style={{
              backgroundColor: 'var(--bg-surface)',
              borderColor: 'var(--border-hairline)',
              borderRadius: 'var(--radius-panel)',
            }}
          >
            <div className="text-[12px] font-medium" style={{ color: 'var(--text-muted)' }}>
              {kpi.label}
            </div>
            <div className="mt-1 text-xl font-semibold tracking-tight" style={{ color: 'var(--text-primary)' }}>
              <OdometerNumber
                value={kpi.prefix ? kpi.value.toLocaleString('en-IN') : kpi.value}
                prefix={kpi.prefix}
              />
            </div>
          </StaggerItem>
        ))}
      </StaggerGroup>

      {/* Main Feature: Either Velocity Split View or 3-Column Pipeline */}
      {concept === 'velocity' ? (
        <VelocitySplitView
          leads={leads}
          onPromote={onPromote}
          onReschedule={onReschedule}
          onNotify={onNotify}
          onWhatsApp={onWhatsApp}
          onScheduleLead={onScheduleLead}
        />
      ) : (
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
          {STAGES.map((stage) => {
            const stageLeads = leads.filter((l) => l.stage === stage.id);
            const stageSum = stageLeads.reduce((s, l) => s + (l.value || 0), 0);

            return (
              <div
                key={stage.id}
                ref={(el) => {
                  stageColumnRefs.current[stage.id] = el;
                }}
                className="flex flex-col border"
                style={{
                  backgroundColor: 'var(--bg-subtle)',
                  borderColor: 'var(--border-hairline)',
                  borderRadius: 'var(--radius-panel)',
                  padding: 'var(--pad-panel)',
                }}
              >
                {/* Column header */}
                <div className="flex items-center justify-between px-2.5 py-2">
                  <div className="flex items-center gap-2">
                    <span
                      className="h-2 w-2 rounded-full"
                      style={{ backgroundColor: stage.dotColor }}
                    />
                    <h3 className="text-[13px] font-semibold" style={{ color: 'var(--text-primary)' }}>
                      {stage.label}
                    </h3>
                    <span className="text-[12px] font-medium tabular-nums" style={{ color: 'var(--text-muted)' }}>
                      <OdometerNumber value={stageLeads.length} />
                    </span>
                  </div>
                  <span className="text-[12px] font-semibold tabular-nums" style={{ color: 'var(--text-secondary)' }}>
                    {formatINR(stageSum)}
                  </span>
                </div>

                {/* Cards */}
                <div className="mt-1 flex flex-1 flex-col gap-2.5 p-1">
                  <AnimatePresence mode="popLayout">
                    {stageLeads.map((lead) => (
                      <LeadCard
                        key={lead.id}
                        lead={lead}
                        onPromote={onPromote}
                        onReschedule={onReschedule}
                        onSelect={onSelectLead}
                        onNotify={onNotify}
                        onWhatsApp={onWhatsApp}
                        stageColumnRefs={stageColumnRefs}
                      />
                    ))}
                  </AnimatePresence>

                  {stageLeads.length === 0 && (
                    <div
                      className="flex flex-1 flex-col items-center justify-center rounded-xl border border-dashed px-4 py-10 text-center"
                      style={{ borderColor: 'var(--border-strong)' }}
                    >
                      <p className="text-[13px] font-medium" style={{ color: 'var(--text-secondary)' }}>
                        No {stage.label.toLowerCase()} yet
                      </p>
                      <p className="mt-1 text-[12px]" style={{ color: 'var(--text-muted)' }}>
                        Promote a lead or add a new one below.
                      </p>
                    </div>
                  )}

                  <button
                    type="button"
                    onClick={() => onNewLeadInStage(stage.id)}
                    className="btn-press btn-ghost mt-1 flex items-center justify-center gap-1.5 rounded-lg border border-dashed py-2 text-[12px] font-medium"
                    style={{
                      borderColor: 'var(--border-strong)',
                      color: 'var(--text-secondary)',
                    }}
                  >
                    <Plus className="h-3.5 w-3.5" strokeWidth={1.75} />
                    <span>Add lead</span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
