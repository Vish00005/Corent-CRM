import React, { useState } from 'react';
import { Calendar, Video, ExternalLink, Plus, UserCheck } from 'lucide-react';
import { ROUTING_RULES } from '../data/mockCrmData';

export default function CalendarView({ meetings, onOpenSchedule, onNotify }) {
  const [scope, setScope] = useState('team');
  const [calendarId, setCalendarId] = useState('');

  return (
    <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
      {/* Left: Agenda & Meetings */}
      <div
        className="border p-5 lg:col-span-8"
        style={{
          backgroundColor: 'var(--bg-surface)',
          borderColor: 'var(--border-hairline)',
          borderRadius: 'var(--radius-panel)',
          boxShadow: 'var(--shadow-sm)',
        }}
      >
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-base font-semibold" style={{ color: 'var(--text-primary)' }}>
              Meetings & Agenda
            </h2>
            <p className="mt-0.5 text-[12px] tabular-nums" style={{ color: 'var(--text-muted)' }}>
              Friday, 18 December 2026
            </p>
          </div>

          <div className="flex items-center gap-2">
            {/* Segmented control without pill clutter */}
            <div
              className="inline-flex rounded-lg border p-0.5"
              style={{
                backgroundColor: 'var(--bg-subtle)',
                borderColor: 'var(--border-hairline)',
              }}
            >
              {[
                { id: 'team', label: 'Team Schedule' },
                { id: 'mine', label: 'My Assigned' },
              ].map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setScope(tab.id)}
                  className="rounded-md px-3 py-1 text-[12px] font-medium"
                  style={{
                    backgroundColor: scope === tab.id ? 'var(--bg-surface)' : 'transparent',
                    color: scope === tab.id ? 'var(--text-primary)' : 'var(--text-muted)',
                    boxShadow: scope === tab.id ? 'var(--shadow-sm)' : 'none',
                  }}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={onOpenSchedule}
              className="btn-press btn-accent inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-[12px] font-semibold"
              style={{
                backgroundColor: 'var(--accent)',
                color: 'var(--accent-contrast)',
              }}
            >
              <Plus className="h-3.5 w-3.5" strokeWidth={2} />
              <span>Schedule Meeting</span>
            </button>
          </div>
        </div>

        <div className="mt-5 space-y-3">
          {meetings.length === 0 ? (
            <div
              className="flex flex-col items-center justify-center rounded-xl border border-dashed py-14 text-center"
              style={{ borderColor: 'var(--border-strong)' }}
            >
              <Calendar className="h-6 w-6" style={{ color: 'var(--text-muted)' }} />
              <p className="mt-2 text-[13px] font-medium" style={{ color: 'var(--text-secondary)' }}>
                No meetings scheduled
              </p>
            </div>
          ) : (
            meetings.map((m) => (
              <div
                key={m.id}
                className="flex flex-wrap items-center justify-between gap-4 border p-4"
                style={{
                  backgroundColor: 'var(--bg-subtle)',
                  borderColor: 'var(--border-hairline)',
                  borderRadius: 'var(--radius-card-inner)',
                }}
              >
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2">
                    <span
                      className="text-[12px] font-semibold tabular-nums"
                      style={{ color: 'var(--accent)' }}
                    >
                      {m.time}
                    </span>
                    <span className="text-[11px] tabular-nums" style={{ color: 'var(--text-muted)' }}>
                      · {m.duration}
                    </span>
                    <span className="text-[11px]" style={{ color: 'var(--text-muted)' }}>
                      · {m.status}
                    </span>
                  </div>
                  <h3 className="mt-1 text-[14px] font-semibold" style={{ color: 'var(--text-primary)' }}>
                    {m.title}
                  </h3>
                  <p className="mt-0.5 text-[12px]" style={{ color: 'var(--text-secondary)' }}>
                    {m.client} ({m.company}) · Routed to {m.consultant}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => onNotify(`Launched ${m.type} link for ${m.client}`)}
                  className="btn-press btn-ghost inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-[12px] font-medium"
                  style={{
                    borderColor: 'var(--border-hairline)',
                    backgroundColor: 'var(--bg-surface)',
                    color: 'var(--text-primary)',
                  }}
                >
                  <Video className="h-3.5 w-3.5" style={{ color: 'var(--accent)' }} />
                  <span>Join Meet</span>
                </button>
              </div>
            ))
          )}
        </div>
      </div>

      {/* Right: Smart Routing + Google Calendar Sync */}
      <div className="space-y-4 lg:col-span-4">
        <div
          className="border p-4"
          style={{
            backgroundColor: 'var(--bg-surface)',
            borderColor: 'var(--border-hairline)',
            borderRadius: 'var(--radius-panel)',
            boxShadow: 'var(--shadow-sm)',
          }}
        >
          <div className="flex items-center gap-2">
            <UserCheck className="h-4 w-4" style={{ color: 'var(--accent)' }} />
            <h3 className="text-[13px] font-semibold" style={{ color: 'var(--text-primary)' }}>
              Auto-Routing Rules
            </h3>
          </div>
          <div className="mt-3 space-y-2.5">
            {Object.entries(ROUTING_RULES).map(([domain, owner]) => (
              <div
                key={domain}
                className="rounded-lg border p-2.5"
                style={{
                  backgroundColor: 'var(--bg-subtle)',
                  borderColor: 'var(--border-hairline)',
                }}
              >
                <div className="text-[11px] font-medium" style={{ color: 'var(--text-muted)' }}>
                  {domain}
                </div>
                <div className="mt-0.5 text-[12px] font-semibold" style={{ color: 'var(--text-primary)' }}>
                  {owner}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div
          className="border p-4"
          style={{
            backgroundColor: 'var(--bg-surface)',
            borderColor: 'var(--border-hairline)',
            borderRadius: 'var(--radius-panel)',
            boxShadow: 'var(--shadow-sm)',
          }}
        >
          <h3 className="text-[13px] font-semibold" style={{ color: 'var(--text-primary)' }}>
            Google Calendar Sync
          </h3>
          <p className="mt-1.5 text-[12px] leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
            Scheduled meetings generate a 1-click Google Calendar event with client details and Meet link.
          </p>

          <button
            type="button"
            onClick={() => onNotify('Opened Google Calendar')}
            className="btn-press btn-ghost mt-3 flex w-full items-center justify-center gap-2 rounded-lg border py-2 text-[12px] font-medium"
            style={{
              borderColor: 'var(--border-hairline)',
              color: 'var(--text-primary)',
            }}
          >
            <ExternalLink className="h-3.5 w-3.5" />
            <span>Open Google Calendar</span>
          </button>

          <div className="mt-3 flex gap-2">
            <input
              type="email"
              value={calendarId}
              onChange={(e) => setCalendarId(e.target.value)}
              placeholder="Calendar email or ID"
              className="min-w-0 flex-1 rounded-lg border px-2.5 py-1.5 text-[12px] outline-none"
              style={{
                backgroundColor: 'var(--bg-subtle)',
                borderColor: 'var(--border-hairline)',
                color: 'var(--text-primary)',
              }}
            />
            <button
              type="button"
              onClick={() => onNotify(calendarId ? `Linked ${calendarId}` : 'Enter a calendar ID first')}
              className="btn-press btn-accent rounded-lg px-3 py-1.5 text-[12px] font-medium"
              style={{
                backgroundColor: 'var(--accent)',
                color: 'var(--accent-contrast)',
              }}
            >
              Embed
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
