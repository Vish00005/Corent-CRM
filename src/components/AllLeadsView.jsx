import React, { useState, useEffect } from 'react';
import { Phone, Eye, ArrowUpDown } from 'lucide-react';
import { Tooltip } from './motion/MotionPrimitives';

const STAGE_DOT = {
  cold: { label: 'Cold', color: '#3B82F6' },
  warm: { label: 'Warm', color: '#F59E0B' },
  hot: { label: 'Hot', color: '#10B981' },
};

export default function AllLeadsView({ leads, onSelectLead, onNotify }) {
  const [sortAsc, setSortAsc] = useState(true);
  const [focusedIndex, setFocusedIndex] = useState(-1);

  const sortedLeads = [...leads].sort((a, b) =>
    sortAsc ? a.name.localeCompare(b.name) : b.name.localeCompare(a.name)
  );

  // Keyboard: NO animation on anything the arrow keys move
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        setFocusedIndex((prev) => Math.min(sortedLeads.length - 1, prev + 1));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setFocusedIndex((prev) => Math.max(0, prev - 1));
      } else if (e.key === 'Enter' && focusedIndex >= 0 && sortedLeads[focusedIndex]) {
        onSelectLead(sortedLeads[focusedIndex]);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [sortedLeads, focusedIndex, onSelectLead]);

  return (
    <div
      className="overflow-hidden border"
      style={{
        backgroundColor: 'var(--bg-surface)',
        borderColor: 'var(--border-hairline)',
        borderRadius: 'var(--radius-panel)',
        boxShadow: 'var(--shadow-sm)',
      }}
    >
      <div
        className="flex items-center justify-between border-b px-4 py-3"
        style={{ borderColor: 'var(--border-hairline)' }}
      >
        <div className="flex items-center gap-3">
          <h2 className="text-[14px] font-semibold" style={{ color: 'var(--text-primary)' }}>
            All Leads
          </h2>
          <span className="text-[12px] tabular-nums" style={{ color: 'var(--text-muted)' }}>
            {sortedLeads.length} records
          </span>
        </div>
        <span className="hidden text-[11px] sm:inline" style={{ color: 'var(--text-muted)' }}>
          Use ↑ ↓ keys to navigate · Enter to open
        </span>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full border-collapse text-left">
          <thead>
            <tr
              className="border-b text-[11px] font-semibold uppercase tracking-wider"
              style={{
                borderColor: 'var(--border-hairline)',
                color: 'var(--text-muted)',
                backgroundColor: 'var(--bg-subtle)',
              }}
            >
              <th className="px-4 py-3">
                <button
                  type="button"
                  onClick={() => setSortAsc((v) => !v)}
                  className="inline-flex items-center gap-1 font-semibold"
                  style={{ color: 'var(--text-muted)' }}
                >
                  <span>Name</span>
                  <ArrowUpDown className="h-3 w-3" />
                </button>
              </th>
              <th className="px-4 py-3">Company</th>
              <th className="px-4 py-3">Phone</th>
              <th className="px-4 py-3">Service</th>
              <th className="px-4 py-3">Stage</th>
              <th className="px-4 py-3">Follow-up</th>
              <th className="px-4 py-3 text-right">Value</th>
              <th className="px-4 py-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y" style={{ borderColor: 'var(--border-hairline)' }}>
            {sortedLeads.map((lead, idx) => {
              const stageMeta = STAGE_DOT[lead.stage] || STAGE_DOT.cold;
              const isKbFocused = idx === focusedIndex;

              return (
                <tr
                  key={lead.id}
                  onClick={() => {
                    setFocusedIndex(idx);
                    onSelectLead(lead);
                  }}
                  className="cursor-pointer text-[13px]"
                  style={{
                    // Instant highlight with zero transition for keyboard navigation
                    backgroundColor: isKbFocused ? 'var(--accent-soft)' : 'transparent',
                    transition: 'none',
                  }}
                >
                  <td className="px-4 py-3 font-medium" style={{ color: 'var(--text-primary)' }}>
                    {lead.name}
                  </td>
                  <td className="px-4 py-3" style={{ color: 'var(--text-secondary)' }}>
                    {lead.company}
                  </td>
                  <td
                    className="px-4 py-3 text-[12px] font-mono-code"
                    style={{ color: 'var(--text-secondary)' }}
                  >
                    {lead.phone}
                  </td>
                  <td className="px-4 py-3 text-[12px]" style={{ color: 'var(--text-secondary)' }}>
                    {lead.service}
                  </td>
                  <td className="px-4 py-3">
                    <span className="inline-flex items-center gap-1.5 text-[12px] font-medium">
                      <span
                        className="h-1.5 w-1.5 rounded-full"
                        style={{ backgroundColor: stageMeta.color }}
                      />
                      <span style={{ color: 'var(--text-primary)' }}>{stageMeta.label}</span>
                    </span>
                  </td>
                  <td
                    className="px-4 py-3 text-[12px] tabular-nums"
                    style={{
                      color: lead.followUp.includes('Overdue')
                        ? 'var(--danger)'
                        : 'var(--text-secondary)',
                    }}
                  >
                    {lead.followUp}
                  </td>
                  <td
                    className="px-4 py-3 text-right font-semibold tabular-nums"
                    style={{ color: lead.value > 0 ? 'var(--text-primary)' : 'var(--text-muted)' }}
                  >
                    {lead.value > 0 ? `₹${lead.value.toLocaleString('en-IN')}` : 'Pending'}
                  </td>
                  <td className="px-4 py-3 text-right" onClick={(e) => e.stopPropagation()}>
                    <div className="inline-flex items-center justify-end gap-1">
                      <Tooltip label="Call">
                        <button
                          type="button"
                          onClick={() => onNotify(`Dialing ${lead.phone}…`)}
                          className="tap-target btn-press btn-ghost flex h-8 w-8 items-center justify-center rounded-lg border"
                          style={{
                            borderColor: 'var(--border-hairline)',
                            color: 'var(--accent)',
                          }}
                          aria-label={`Call ${lead.name}`}
                        >
                          <Phone className="h-3.5 w-3.5" strokeWidth={1.75} />
                        </button>
                      </Tooltip>
                      <Tooltip label="View details">
                        <button
                          type="button"
                          onClick={() => onSelectLead(lead)}
                          className="tap-target btn-press btn-ghost flex h-8 w-8 items-center justify-center rounded-lg border"
                          style={{
                            borderColor: 'var(--border-hairline)',
                            color: 'var(--text-secondary)',
                          }}
                          aria-label={`View ${lead.name}`}
                        >
                          <Eye className="h-3.5 w-3.5" strokeWidth={1.75} />
                        </button>
                      </Tooltip>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
