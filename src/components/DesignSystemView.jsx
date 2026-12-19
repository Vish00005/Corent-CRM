import React, { useState } from 'react';
import { CONCEPTS } from '../data/mockCrmData';
import { OdometerNumber, Tooltip } from './motion/MotionPrimitives';
import { Plus, Phone, Check, ArrowRight, Sparkles } from 'lucide-react';

export default function DesignSystemView({ activeConcept, onChangeConcept }) {
  const [demoCount, setDemoCount] = useState(142);

  const tokens = [
    { name: '--bg-canvas', label: 'Canvas', hex: 'Theme adaptive' },
    { name: '--bg-surface', label: 'Surface', hex: 'Theme adaptive' },
    { name: '--accent', label: 'Primary Accent', hex: '#0D9488 / #14B8A6' },
    { name: '--gold', label: 'Brand Gold', hex: '#C89B3C' },
    { name: '--text-primary', label: 'Primary Text', hex: 'WCAG AAA' },
    { name: '--danger', label: 'Overdue / Alert', hex: '#DC2626 / #F87171' },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div
        className="border p-6"
        style={{
          backgroundColor: 'var(--bg-surface)',
          borderColor: 'var(--border-hairline)',
          borderRadius: 'var(--radius-panel)',
        }}
      >
        <h2 className="text-lg font-semibold" style={{ color: 'var(--text-primary)' }}>
          TheCorent CRM Design System
        </h2>
        <p className="mt-1 max-w-2xl text-[13px] leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
          A unified token architecture powering three distinct CRM dashboard concepts—eliminating badge clutter, enforcing optical alignment, and delivering sub-300ms GPU-accelerated motion.
        </p>

        {/* Three Concepts Selector */}
        <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-3">
          {CONCEPTS.map((c) => {
            const active = activeConcept === c.id;
            return (
              <button
                key={c.id}
                type="button"
                onClick={() => onChangeConcept(c.id)}
                className="btn-press rounded-xl border p-4 text-left"
                style={{
                  borderColor: active ? 'var(--accent)' : 'var(--border-hairline)',
                  backgroundColor: active ? 'var(--accent-soft)' : 'var(--bg-subtle)',
                }}
              >
                <div className="flex items-center justify-between">
                  <span className="text-[13px] font-semibold" style={{ color: 'var(--text-primary)' }}>
                    {c.name}
                  </span>
                  {active && <Check className="h-4 w-4" style={{ color: 'var(--accent)' }} />}
                </div>
                <p className="mt-1 text-[12px]" style={{ color: 'var(--text-secondary)' }}>
                  {c.tagline}
                </p>
              </button>
            );
          })}
        </div>
      </div>

      {/* Color & Radius Tokens */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
        <div
          className="border p-5"
          style={{
            backgroundColor: 'var(--bg-surface)',
            borderColor: 'var(--border-hairline)',
            borderRadius: 'var(--radius-panel)',
          }}
        >
          <h3 className="text-[14px] font-semibold" style={{ color: 'var(--text-primary)' }}>
            Semantic Color Tokens
          </h3>
          <div className="mt-4 grid grid-cols-2 gap-3">
            {tokens.map((t) => (
              <div
                key={t.name}
                className="flex items-center gap-3 rounded-lg border p-2.5"
                style={{ borderColor: 'var(--border-hairline)', backgroundColor: 'var(--bg-subtle)' }}
              >
                <span
                  className="h-8 w-8 shrink-0 rounded-md border"
                  style={{ backgroundColor: `var(${t.name})`, borderColor: 'var(--border-strong)' }}
                />
                <div className="min-w-0">
                  <div className="truncate text-[12px] font-semibold" style={{ color: 'var(--text-primary)' }}>
                    {t.label}
                  </div>
                  <div className="truncate font-mono-code text-[11px]" style={{ color: 'var(--text-muted)' }}>
                    {t.name}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Inner Radius = Outer - Padding + Interactive Motion */}
        <div
          className="border p-5"
          style={{
            backgroundColor: 'var(--bg-surface)',
            borderColor: 'var(--border-hairline)',
            borderRadius: 'var(--radius-panel)',
          }}
        >
          <h3 className="text-[14px] font-semibold" style={{ color: 'var(--text-primary)' }}>
            Geometry & Motion Rules
          </h3>

          <div className="mt-4 space-y-4">
            {/* Concentric Radius Demo */}
            <div
              className="border"
              style={{
                borderRadius: 'var(--radius-modal)',
                padding: 'var(--pad-modal)',
                borderColor: 'var(--border-strong)',
                backgroundColor: 'var(--bg-subtle)',
              }}
            >
              <div
                className="border p-3"
                style={{
                  borderRadius: 'var(--radius-modal-inner)',
                  borderColor: 'var(--accent)',
                  backgroundColor: 'var(--bg-surface)',
                }}
              >
                <div className="text-[12px] font-semibold" style={{ color: 'var(--text-primary)' }}>
                  Inner Radius = Outer - Padding
                </div>
                <div className="mt-0.5 font-mono-code text-[11px]" style={{ color: 'var(--text-muted)' }}>
                  20px outer − 12px pad = 8px inner
                </div>
              </div>
            </div>

            {/* Interactive Controls Demo */}
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setDemoCount((c) => c + 17)}
                  className="btn-press btn-accent hover-nudge inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-[13px] font-semibold"
                  style={{ backgroundColor: 'var(--accent)', color: 'var(--accent-contrast)' }}
                >
                  <Plus className="h-3.5 w-3.5" />
                  <span>Roll Odometer</span>
                  <ArrowRight className="nudge-child h-3.5 w-3.5" />
                </button>

                <Tooltip label="44px tap target">
                  <button
                    type="button"
                    className="tap-target btn-press btn-ghost flex h-8 w-8 items-center justify-center rounded-lg border"
                    style={{ borderColor: 'var(--border-hairline)', color: 'var(--text-primary)' }}
                  >
                    <Phone className="h-3.5 w-3.5" />
                  </button>
                </Tooltip>

                <Tooltip label="Zero-delay second tooltip">
                  <button
                    type="button"
                    className="tap-target btn-press btn-ghost flex h-8 w-8 items-center justify-center rounded-lg border"
                    style={{ borderColor: 'var(--border-hairline)', color: 'var(--accent)' }}
                  >
                    <Sparkles className="h-3.5 w-3.5" />
                  </button>
                </Tooltip>
              </div>

              <div className="text-xl font-semibold" style={{ color: 'var(--text-primary)' }}>
                <OdometerNumber value={demoCount} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
